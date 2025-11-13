import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { motion } from 'motion/react';
import { Search, X } from 'lucide-react';

interface FilterBarProps {
  onSearchChange: (search: string) => void;
  onAreaChange: (area: string) => void;
  onCityChange: (city: string) => void;
  onSkillChange: (skill: string) => void;
  areas: string[];
  cities: string[];
  skills: string[];
  searchValue: string;
  areaValue: string;
  cityValue: string;
  skillValue: string;
  onReset: () => void;
}

export function FilterBar({
  onSearchChange,
  onAreaChange,
  onCityChange,
  onSkillChange,
  areas,
  cities,
  skills,
  searchValue,
  areaValue,
  cityValue,
  skillValue,
  onReset,
}: FilterBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasActiveFilters = searchValue || areaValue || cityValue || skillValue;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 border border-slate-700 dark:border-slate-800 rounded-lg p-4 mb-6"
    >
      <div className="flex flex-col gap-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Buscar por nome, cargo ou habilidade..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-blue-500"
          />
        </div>

        {/* Filters Toggle */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm text-slate-300 hover:text-slate-100 transition-colors flex items-center gap-2"
        >
          {isExpanded ? '▼' : '▶'} Filtros Avançados
          {hasActiveFilters && (
            <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">
              {[searchValue, areaValue, cityValue, skillValue].filter(Boolean).length}
            </span>
          )}
        </button>

        {/* Expanded Filters */}
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-700 dark:border-slate-800"
          >
            {/* Area Filter */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: 0.05 }}
            >
              <Select value={areaValue} onValueChange={onAreaChange}>
                <SelectTrigger className="bg-slate-800 dark:bg-slate-900 border-slate-700 dark:border-slate-800 text-white">
                  <SelectValue placeholder="Selecionar Área" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 dark:bg-slate-900 border-slate-700 dark:border-slate-800">
                  <SelectItem value="">Todas as Áreas</SelectItem>
                  {areas.map((area) => (
                    <SelectItem key={area} value={area}>
                      {area}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>

            {/* City Filter */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
            >
              <Select value={cityValue} onValueChange={onCityChange}>
                <SelectTrigger className="bg-slate-800 dark:bg-slate-900 border-slate-700 dark:border-slate-800 text-white">
                  <SelectValue placeholder="Selecionar Cidade" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 dark:bg-slate-900 border-slate-700 dark:border-slate-800">
                  <SelectItem value="">Todas as Cidades</SelectItem>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>

            {/* Skill Filter */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: 0.15 }}
            >
              <Select value={skillValue} onValueChange={onSkillChange}>
                <SelectTrigger className="bg-slate-800 dark:bg-slate-900 border-slate-700 dark:border-slate-800 text-white">
                  <SelectValue placeholder="Selecionar Habilidade" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 dark:bg-slate-900 border-slate-700 dark:border-slate-800">
                  <SelectItem value="">Todas as Habilidades</SelectItem>
                  {skills.map((skill) => (
                    <SelectItem key={skill} value={skill}>
                      {skill}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>
          </motion.div>
        )}

        {/* Reset Button */}
        {hasActiveFilters && (
          <Button
            onClick={onReset}
            variant="outline"
            size="sm"
            className="w-full border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <X className="w-4 h-4 mr-2" />
            Limpar Filtros
          </Button>
        )}
      </div>
    </motion.div>
  );
}
