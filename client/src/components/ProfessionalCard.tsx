import { Professional } from '@/types/professional';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';

interface ProfessionalCardProps {
  professional: Professional;
  onClick: () => void;
}

export function ProfessionalCard({ professional, onClick }: ProfessionalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      <Card
        onClick={onClick}
        className="cursor-pointer overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 border-slate-700 dark:border-slate-800 hover:border-slate-600 dark:hover:border-slate-700 transition-all duration-300 h-full flex flex-col shadow-lg hover:shadow-xl"
      >
        <div className="aspect-square overflow-hidden bg-slate-700">
          <motion.img
            src={professional.foto}
            alt={professional.nome}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-white text-lg mb-1 line-clamp-2">
            {professional.nome}
          </h3>

          <p className="text-sm text-slate-300 mb-3 line-clamp-2">
            {professional.cargo}
          </p>

          <div className="flex items-center gap-1 mb-3 text-xs text-slate-400">
            <span>📍</span>
            <span className="line-clamp-1">{professional.localizacao}</span>
          </div>

          <div className="flex flex-wrap gap-1 mt-auto">
            {professional.habilidadesTecnicas.slice(0, 3).map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="text-xs bg-blue-900 text-blue-100 hover:bg-blue-800 dark:bg-blue-950 dark:text-blue-200"
              >
                {skill}
              </Badge>
            ))}
            {professional.habilidadesTecnicas.length > 3 && (
              <Badge variant="outline" className="text-xs dark:border-slate-700 dark:text-slate-400">
                +{professional.habilidadesTecnicas.length - 3}
              </Badge>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
