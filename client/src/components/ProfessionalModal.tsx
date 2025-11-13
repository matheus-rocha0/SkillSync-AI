import { Professional } from '@/types/professional';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';
import { Mail, ThumbsUp, X } from 'lucide-react';


interface ProfessionalModalProps {
  professional: Professional | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProfessionalModal({ professional, isOpen, onClose }: ProfessionalModalProps) {
  if (!professional) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-b from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 border-slate-700 dark:border-slate-800">
        <DialogHeader className="flex flex-row items-start justify-between">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </DialogHeader>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6 pr-4"
        >
          {/* Header Section */}
          <div className="flex gap-4 items-start">
            <motion.img
              src={professional.foto}
              alt={professional.nome}
              className="w-24 h-24 rounded-lg object-cover"
              whileHover={{ scale: 1.05 }}
            />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-1">{professional.nome}</h2>
              <p className="text-slate-300 mb-2">{professional.cargo}</p>
              <p className="text-sm text-slate-400 mb-3">📍 {professional.localizacao}</p>
              <p className="text-sm text-slate-300 italic">{professional.resumo}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white flex-1"
                onClick={() => {
                  alert(`Recomendação enviada para ${professional.nome}!`);
                  onClose();
                }}
              >
                <ThumbsUp className="w-4 h-4 mr-2" />
                Recomendar Profissional
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700 flex-1"
                onClick={() => {
                  alert(`Mensagem aberta para ${professional.nome}!`);
                  onClose();
                }}
              >
                <Mail className="w-4 h-4 mr-2" />
                Enviar Mensagem
              </Button>
            </motion.div>
          </div>

          {/* Accordion Sections */}
          <div className="space-y-2">
            {/* Visão Geral */}
            <details className="bg-slate-800/50 dark:bg-slate-900/50 border border-slate-700 dark:border-slate-800 rounded-lg p-4 cursor-pointer group">
              <summary className="text-white font-semibold flex items-center justify-between">
                Visão Geral
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="space-y-4 text-slate-300 mt-4">
                <div>
                  <h4 className="font-semibold text-white mb-2">Áreas de Interesse</h4>
                  <div className="flex flex-wrap gap-2">
                    {professional.areaInteresses.map((interest) => (
                      <Badge key={interest} variant="secondary" className="bg-purple-900 text-purple-100">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </details>

            {/* Experiência */}
            <details className="bg-slate-800/50 dark:bg-slate-900/50 border border-slate-700 dark:border-slate-800 rounded-lg p-4 cursor-pointer group">
              <summary className="text-white font-semibold flex items-center justify-between">
                Experiência ({professional.experiencias.length})
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="space-y-4 text-slate-300 mt-4">
                {professional.experiencias.length > 0 ? (
                  professional.experiencias.map((exp, idx) => (
                    <div key={idx} className="border-l-2 border-blue-600 pl-4">
                      <h4 className="font-semibold text-white">{exp.cargo}</h4>
                      <p className="text-sm text-slate-400">{exp.empresa}</p>
                      <p className="text-xs text-slate-500">
                        {exp.inicio} - {exp.fim}
                      </p>
                      <p className="text-sm mt-2">{exp.descricao}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-400">Nenhuma experiência registrada</p>
                )}
              </div>
            </details>

            {/* Habilidades Técnicas */}
            <details className="bg-slate-800/50 dark:bg-slate-900/50 border border-slate-700 dark:border-slate-800 rounded-lg p-4 cursor-pointer group">
              <summary className="text-white font-semibold flex items-center justify-between">
                Habilidades Técnicas
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="flex flex-wrap gap-2 mt-4">
                {professional.habilidadesTecnicas.map((skill) => (
                  <Badge key={skill} className="bg-blue-900 text-blue-100">
                    {skill}
                  </Badge>
                ))}
              </div>
            </details>

            {/* Soft Skills */}
            <details className="bg-slate-800/50 dark:bg-slate-900/50 border border-slate-700 dark:border-slate-800 rounded-lg p-4 cursor-pointer group">
              <summary className="text-white font-semibold flex items-center justify-between">
                Soft Skills
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="flex flex-wrap gap-2 mt-4">
                {professional.softSkills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="bg-green-900 text-green-100">
                    {skill}
                  </Badge>
                ))}
              </div>
            </details>

            {/* Formação */}
            <details className="bg-slate-800/50 dark:bg-slate-900/50 border border-slate-700 dark:border-slate-800 rounded-lg p-4 cursor-pointer group">
              <summary className="text-white font-semibold flex items-center justify-between">
                Formação ({professional.formacao.length})
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="space-y-3 text-slate-300 mt-4">
                {professional.formacao.length > 0 ? (
                  professional.formacao.map((edu, idx) => (
                    <div key={idx}>
                      <h4 className="font-semibold text-white">{edu.curso}</h4>
                      <p className="text-sm text-slate-400">{edu.instituicao}</p>
                      <p className="text-xs text-slate-500">{edu.ano}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-400">Nenhuma formação registrada</p>
                )}
              </div>
            </details>

            {/* Certificações */}
            {professional.certificacoes.length > 0 && (
              <details className="bg-slate-800/50 dark:bg-slate-900/50 border border-slate-700 dark:border-slate-800 rounded-lg p-4 cursor-pointer group">
                <summary className="text-white font-semibold flex items-center justify-between">
                  Certificações
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="flex flex-wrap gap-2 mt-4">
                  {professional.certificacoes.map((cert) => (
                    <Badge key={cert} variant="outline" className="border-slate-600 text-slate-300">
                      ✓ {cert}
                    </Badge>
                  ))}
                </div>
              </details>
            )}

            {/* Idiomas */}
            {professional.idiomas.length > 0 && (
              <details className="bg-slate-800/50 dark:bg-slate-900/50 border border-slate-700 dark:border-slate-800 rounded-lg p-4 cursor-pointer group">
                <summary className="text-white font-semibold flex items-center justify-between">
                  Idiomas
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="space-y-2 text-slate-300 mt-4">
                  {professional.idiomas.map((lang, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span className="font-medium">{lang.idioma}</span>
                      <span className="text-slate-400">{lang.nivel}</span>
                    </div>
                  ))}
                </div>
              </details>
            )}
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
