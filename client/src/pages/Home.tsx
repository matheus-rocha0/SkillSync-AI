import { useState, useMemo } from 'react';
import { useProfessionals } from '@/hooks/useProfessionals';
import { ProfessionalCard } from '@/components/ProfessionalCard';
import { FilterBar } from '@/components/FilterBar';
import { ProfessionalModal } from '@/components/ProfessionalModal';
import { Header } from '@/components/Header';
import { Professional } from '@/types/professional';
import { motion } from 'motion/react';
import { Loader2, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const { professionals, loading, error } = useProfessionals();
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter states
  const [searchValue, setSearchValue] = useState('');
  const [areaValue, setAreaValue] = useState('');
  const [cityValue, setCityValue] = useState('');
  const [skillValue, setSkillValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Extract unique values for filters
  const areas = useMemo(() => {
    return Array.from(new Set(professionals.map((p) => p.area))).sort();
  }, [professionals]);

  const cities = useMemo(() => {
    return Array.from(new Set(professionals.map((p) => p.localizacao))).sort();
  }, [professionals]);

  const skills = useMemo(() => {
    const allSkills = professionals.flatMap((p) => p.habilidadesTecnicas);
    return Array.from(new Set(allSkills)).sort();
  }, [professionals]);

  // Filter professionals
  const filteredProfessionals = useMemo(() => {
    return professionals.filter((professional) => {
      const searchLower = searchValue.toLowerCase();
      const matchesSearch =
        searchValue === '' ||
        professional.nome.toLowerCase().includes(searchLower) ||
        professional.cargo.toLowerCase().includes(searchLower) ||
        professional.resumo.toLowerCase().includes(searchLower) ||
        professional.habilidadesTecnicas.some((skill) =>
          skill.toLowerCase().includes(searchLower)
        );

      const matchesArea = areaValue === '' || professional.area === areaValue;
      const matchesCity = cityValue === '' || professional.localizacao === cityValue;
      const matchesSkill =
        skillValue === '' || professional.habilidadesTecnicas.includes(skillValue);

      return matchesSearch && matchesArea && matchesCity && matchesSkill;
    });
  }, [professionals, searchValue, areaValue, cityValue, skillValue]);

  // Pagination
  const itemsPerPage = 12;
  const totalPages = Math.ceil(filteredProfessionals.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProfessionals = filteredProfessionals.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleResetFilters = () => {
    setSearchValue('');
    setAreaValue('');
    setCityValue('');
    setSkillValue('');
    setCurrentPage(1);
  };

  const handleProfessionalClick = (professional: Professional) => {
    setSelectedProfessional(professional);
    setIsModalOpen(true);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Erro ao carregar</h1>
          <p className="text-slate-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 dark:bg-slate-900">
        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <FilterBar
            onSearchChange={setSearchValue}
            onAreaChange={setAreaValue}
            onCityChange={setCityValue}
            onSkillChange={setSkillValue}
            areas={areas}
            cities={cities}
            skills={skills}
            searchValue={searchValue}
            areaValue={areaValue}
            cityValue={cityValue}
            skillValue={skillValue}
            onReset={handleResetFilters}
          />
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
            <p className="text-slate-400">Carregando profissionais...</p>
          </div>
        )}

        {/* Results Info */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-6 flex items-center justify-between dark:text-slate-300"
          >
            <p className="text-slate-300 dark:text-slate-400">
              Mostrando <span className="font-semibold text-white">{paginatedProfessionals.length}</span> de{' '}
              <span className="font-semibold text-white">{filteredProfessionals.length}</span> profissionais
            </p>
            {filteredProfessionals.length === 0 && (
              <Button
                onClick={handleResetFilters}
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Limpar Filtros
              </Button>
            )}
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && filteredProfessionals.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 bg-slate-800 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-slate-500 dark:text-slate-600" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Nenhum profissional encontrado</h3>
            <p className="text-slate-400 dark:text-slate-500 mb-6">
              Tente ajustar seus filtros ou fazer uma nova busca
            </p>
            <Button
              onClick={handleResetFilters}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Limpar Filtros
            </Button>
          </motion.div>
        )}

        {/* Grid of Cards */}
        {!loading && filteredProfessionals.length > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, staggerChildren: 0.05 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8"
            >
              {paginatedProfessionals.map((professional) => (
                <ProfessionalCard
                  key={professional.id}
                  professional={professional}
                  onClick={() => handleProfessionalClick(professional)}
                />
              ))}
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center gap-2 py-8"
              >
                <Button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  variant="outline"
                  className="border-slate-600 dark:border-slate-700 text-slate-300 dark:text-slate-400 hover:bg-slate-700 dark:hover:bg-slate-800 disabled:opacity-50"
                >
                  ← Anterior
                </Button>

                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      variant={currentPage === page ? 'default' : 'outline'}
                      className={
                        currentPage === page
                          ? 'bg-blue-600 hover:bg-blue-700 text-white'
                          : 'border-slate-600 dark:border-slate-700 text-slate-300 dark:text-slate-400 hover:bg-slate-700 dark:hover:bg-slate-800'
                      }
                    >
                      {page}
                    </Button>
                  ))}
                </div>

                <Button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  variant="outline"
                  className="border-slate-600 dark:border-slate-700 text-slate-300 dark:text-slate-400 hover:bg-slate-700 dark:hover:bg-slate-800 disabled:opacity-50"
                >
                  Próxima →
                </Button>
              </motion.div>
            )}
          </>
        )}
      </main>

      {/* Modal */}
      <ProfessionalModal
        professional={selectedProfessional}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
