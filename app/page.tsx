"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FileText, Video, Music, Image as ImageIcon,
  Download, ExternalLink, BookOpen, FileCheck, Link as LinkIcon,
  Building2, TrendingUp, Users, Cpu, Leaf, Scale
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Image from "next/image";
import Link from "next/link";

// --- UTILS ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- COMPONENTS ---

// 1. HERO SECTION
const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] pt-20 pb-32 px-4 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0">
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, -60, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-[110px]"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/10 via-purple-500/10 to-cyan-500/10 border border-orange-500/20 backdrop-blur-sm text-sm font-medium text-orange-300 mb-8 shadow-lg shadow-orange-500/10"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <BookOpen size={16} />
          </motion.div>
          <span>Materiais do NotebookLM</span>
          <motion.div
            className="w-2 h-2 rounded-full bg-orange-400"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="text-4xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-center mb-6 leading-[1.1]"
        >
          🌍 <span className="block bg-gradient-to-r from-white via-orange-200 to-cyan-200 bg-clip-text text-transparent">
            Análise PESTEL
          </span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="block mt-2 bg-gradient-to-r from-orange-300 via-purple-300 to-pink-300 bg-clip-text text-transparent"
          >
            Aplicações
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="block mt-2 bg-gradient-to-r from-cyan-300 via-blue-300 to-orange-300 bg-clip-text text-transparent"
          >
            no Mercado Moderno
          </motion.span>
        </motion.h1>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 mb-12"
        >
          <p className="text-gray-300 text-base sm:text-lg md:text-xl max-w-4xl mx-auto leading-relaxed px-4">
            Essas fontes exploram o papel transformador da tecnologia e de análises estratégicas no cenário econômico atual, com foco especial no mercado brasileiro e global. Um dos estudos detalha como o e-commerce desafia o varejo tradicional, exigindo inovação e a adoção de modelos omnichannel para a sobrevivência das lojas físicas.
          </p>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-4xl mx-auto leading-relaxed mt-4 px-4">
            Outro texto demonstra a aplicação da análise PESTEL no setor bancário para melhorar a governança e a eficiência frente às variáveis macroambientais e à digitalização financeira. Por fim, um relatório discute como a futura tecnologia 6G poderá atuar como um motor fundamental para alcançar os Objetivos de Desenvolvimento Sustentável da ONU até 2030.
          </p>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 1, duration: 1, ease: "easeOut" }}
          className="h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent max-w-2xl mx-auto mt-12"
        />

        {/* Stats or highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-12"
        >
          <div className="px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
              PESTEL
            </div>
            <div className="text-xs text-gray-400 mt-1">Análise Estratégica</div>
          </div>
          <div className="px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Brasil
            </div>
            <div className="text-xs text-gray-400 mt-1">Mercado Nacional</div>
          </div>
          <div className="px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Global
            </div>
            <div className="text-xs text-gray-400 mt-1">Perspectiva Mundial</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-gray-400"
        >
          <span className="text-xs">Role para explorar</span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-500/50 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-orange-400"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// 2. ABOUT SECTION - PESTEL Factors
const AboutSection = () => {
  const pestelFactors = [
    {
      id: "politico",
      title: "Político",
      icon: Building2,
      description: "Estabilidade institucional, políticas públicas e marcos regulatórios que definem a segurança e previsibilidade para investimentos.",
      gradient: "from-red-500/20 to-orange-500/20",
      iconColor: "text-red-400",
      borderColor: "border-red-500/30",
      details: "Influência governamental e estabilidade política são essenciais para ambos os setores, com o fotovoltaico dependendo de incentivos diretos e o bancário valorizando previsibilidade."
    },
    {
      id: "economico",
      title: "Econômico",
      icon: TrendingUp,
      description: "Crescimento do PIB, inflação, taxas de juros e câmbio que impactam diretamente a rentabilidade e os custos operacionais.",
      gradient: "from-green-500/20 to-emerald-500/20",
      iconColor: "text-green-400",
      borderColor: "border-green-500/30",
      details: "Ambos os setores são sensíveis ao câmbio, mas enquanto o aumento de tarifas energéticas impulsiona o fotovoltaico, o bancário precisa gerenciar volatilidade de carteiras."
    },
    {
      id: "social",
      title: "Social",
      icon: Users,
      description: "Tendências demográficas, culturais e comportamentais que moldam a demanda por produtos e serviços.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      iconColor: "text-blue-400",
      borderColor: "border-blue-500/30",
      details: "O setor bancário adapta-se a investidores mais informados e digitalizados, enquanto o fotovoltaico atende consumidores motivados principalmente pela economia financeira (84%)."
    },
    {
      id: "tecnologico",
      title: "Tecnológico",
      icon: Cpu,
      description: "Inovação tecnológica que redefine modelos de negócio, otimiza processos e cria novos mercados.",
      gradient: "from-purple-500/20 to-pink-500/20",
      iconColor: "text-purple-400",
      borderColor: "border-purple-500/30",
      details: "No bancário, tecnologia transforma processos (IA, fintechs). No fotovoltaico, a evolução tecnológica é o próprio produto, com eficiência aumentando 41% e preços caindo 90% em 10 anos."
    },
    {
      id: "ambiental",
      title: "Ambiental",
      icon: Leaf,
      description: "Sustentabilidade, mudanças climáticas e práticas responsáveis que criam oportunidades de negócio.",
      gradient: "from-emerald-500/20 to-teal-500/20",
      iconColor: "text-emerald-400",
      borderColor: "border-emerald-500/30",
      details: "A maior sinergia entre os setores: o financiamento verde e critérios ESG do setor bancário criam condições ideais para financiar a expansão do setor fotovoltaico."
    },
    {
      id: "legal",
      title: "Legal",
      icon: Scale,
      description: "Arcabouço legal que define regras de operação, compliance e proteção ao consumidor.",
      gradient: "from-orange-500/20 to-violet-500/20",
      iconColor: "text-orange-400",
      borderColor: "border-orange-500/30",
      details: "Setor bancário opera sob regulamentação madura (Basileia III), enquanto o fotovoltaico tem legislação recente e dinâmica focada em fomento (Lei 14.300/2022)."
    }
  ];

  return (
    <section className="relative max-w-7xl mx-auto px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
          Análise PESTEL
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Os seis fatores macroambientais que moldam os mercados e influenciam decisões estratégicas
        </p>
      </motion.div>

      {/* 6 Cards Grid - 3 colunas, 2 linhas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {pestelFactors.map((factor, index) => {
          const IconComponent = factor.icon;
          return (
            <motion.div
              key={factor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative rounded-3xl bg-white/[0.02] border p-6 hover:border-opacity-50 transition-all duration-300 overflow-hidden ${factor.borderColor}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${factor.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative z-10">
                <div className={`p-4 rounded-2xl bg-white/5 mb-4 w-fit ${factor.iconColor}`}>
                  <IconComponent size={28} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{factor.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{factor.description}</p>

                <div className="pt-4 border-t border-white/5">
                  <p className="text-gray-500 text-xs leading-relaxed">{factor.details}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Card de Conclusão - Largura Total */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="relative rounded-3xl bg-gradient-to-br from-orange-500/10 via-purple-500/10 to-cyan-500/10 border border-orange-500/30 p-8 md:p-12 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-cyan-500/5 opacity-50" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-orange-500/20 text-orange-300">
              <BookOpen size={24} />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-300 to-cyan-300 bg-clip-text text-transparent">
              Conclusão Estratégica
            </h3>
          </div>

          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6 max-w-4xl">
            A análise PESTEL comparativa revela que, embora os setores financeiro e de energia fotovoltaica operem com lógicas distintas, ambos estão expostos a forças macroeconômicas comuns que criam uma relação interdependente e rica em oportunidades sinérgicas.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <h4 className="font-semibold text-orange-300 mb-2">Oportunidade Principal</h4>
              <p className="text-gray-400 text-sm">
                A convergência entre financiamento orientado por critérios ESG e a crescente viabilidade econômica da energia solar representa uma das mais importantes fronteiras de crescimento para investidores e instituições financeiras no Brasil.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <h4 className="font-semibold text-cyan-300 mb-2">Próxima Fronteira</h4>
              <p className="text-gray-400 text-sm">
                O financiamento de tecnologias adjacentes, como armazenamento de energia e modernização da rede, será crucial para consolidar uma economia de baixo carbono a longo prazo.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-orange-500/20 text-orange-300 rounded-full text-sm font-medium">
              Sinergias Estratégicas
            </span>
            <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">
              Investimento Cruzado
            </span>
            <span className="px-4 py-2 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-medium">
              Economia de Baixo Carbono
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

// 3. MATERIALS SECTION
const MaterialCard = ({
  title,
  description,
  type,
  file,
  icon,
  delay,
  notebookUrl,
  tags
}: {
  title: string;
  description: string;
  type: "document" | "video" | "audio" | "image";
  file: string;
  icon: React.ReactNode;
  delay: number;
  notebookUrl?: string;
  tags?: string[];
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getTypeColor = () => {
    switch (type) {
      case "document": return "from-orange-500/20 to-purple-500/20";
      case "video": return "from-red-500/20 to-pink-500/20";
      case "audio": return "from-green-500/20 to-emerald-500/20";
      case "image": return "from-blue-500/20 to-cyan-500/20";
      default: return "from-gray-500/20 to-gray-600/20";
    }
  };

  // Verificar se é um arquivo markdown
  const isMarkdown = file.endsWith('.md');
  const fileSlug = isMarkdown ? file.replace('.md', '') : null;
  const viewUrl = isMarkdown ? `/markdown/${fileSlug}` : `/${file}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-3xl bg-white/[0.02] border border-white/10 p-6 hover:border-orange-500/50 transition-all duration-300 overflow-hidden"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${getTypeColor()} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl bg-orange-500/10 text-orange-400">
            {icon}
          </div>
          {isMarkdown ? (
            <Link
              href={viewUrl}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <ExternalLink size={18} className="text-gray-400" />
            </Link>
          ) : (
            <a
              href={`/${file}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              onClick={(e) => {
                if (type === "image") {
                  e.preventDefault();
                  window.open(`/${file}`, "_blank");
                }
              }}
            >
              <ExternalLink size={18} className="text-gray-400" />
            </a>
          )}
        </div>

        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">{description}</p>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-orange-500/10 text-orange-300 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <a
            href={`/${file}`}
            download
            className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 rounded-lg text-sm font-medium transition-colors"
          >
            <Download size={16} />
            Baixar
          </a>
          {isMarkdown ? (
            <Link
              href={viewUrl}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 rounded-lg text-sm font-medium transition-colors"
            >
              <FileText size={16} />
              Ver Formatado
            </Link>
          ) : (
            <a
              href={`/${file}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-lg text-sm font-medium transition-colors"
            >
              <ExternalLink size={16} />
              Abrir
            </a>
          )}
          {notebookUrl && (
            <a
              href={notebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-lg text-sm font-medium transition-colors"
              title="Abrir no NotebookLM"
            >
              <LinkIcon size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

interface Material {
  id: string;
  title: string;
  description: string;
  type: "document" | "video" | "audio" | "image";
  file: string;
  category: string;
  notebookUrl?: string;
  tags?: string[];
}

const MaterialsSection = () => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetch("/materials.json")
      .then((res) => res.json())
      .then((data) => {
        setMaterials(data.materials || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao carregar materiais:", err);
        setLoading(false);
      });
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case "document":
        return <FileText size={24} />;
      case "video":
        return <Video size={24} />;
      case "audio":
        return <Music size={24} />;
      case "image":
        return <ImageIcon size={24} />;
      default:
        return <FileCheck size={24} />;
    }
  };

  if (!mounted) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
            Materiais Disponíveis
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Todos os artefatos gerados pelo NotebookLM organizados por categoria
          </p>
        </div>
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-400"></div>
          <p className="mt-4 text-gray-400">Carregando materiais...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
          Materiais Disponíveis
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Todos os artefatos gerados pelo NotebookLM organizados por categoria
        </p>
      </motion.div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-400"></div>
          <p className="mt-4 text-gray-400">Carregando materiais...</p>
        </div>
      ) : materials.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400">Nenhum material encontrado.</p>
          <p className="text-gray-500 text-sm mt-2">
            Adicione materiais editando o arquivo <code className="bg-white/5 px-2 py-1 rounded">public/materials.json</code>
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Ou use o comando: <code className="bg-white/5 px-2 py-1 rounded">npm run add-material</code>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((material, index) => (
            <MaterialCard
              key={material.id}
              title={material.title}
              description={material.description}
              type={material.type}
              file={material.file}
              icon={getIcon(material.type)}
              delay={index * 0.1}
              notebookUrl={material.notebookUrl}
              tags={material.tags}
            />
          ))}
        </div>
      )}
    </section>
  );
};

// 3. MEDIA PREVIEW SECTION
const MediaPreview = () => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetch("/materials.json")
      .then((res) => res.json())
      .then((data) => {
        setMaterials(data.materials || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao carregar materiais:", err);
        setLoading(false);
      });
  }, []);

  const videos = materials.filter((m) => m.type === "video");
  const audios = materials.filter((m) => m.type === "audio");
  const images = materials.filter((m) => m.type === "image");

  if (!mounted || loading) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
          Visualizações
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Video Players */}
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="rounded-3xl bg-white/[0.02] border border-white/10 p-6 overflow-hidden"
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Video size={24} className="text-red-400" />
              {video.title}
            </h3>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black/20">
              <video
                controls
                className="w-full h-full"
                src={`/${video.file}`}
              >
                Seu navegador não suporta o elemento de vídeo.
              </video>
            </div>
          </motion.div>
        ))}

        {/* Audio Players */}
        {audios.map((audio, index) => (
          <motion.div
            key={audio.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (videos.length + index) * 0.1 }}
            className="rounded-3xl bg-white/[0.02] border border-white/10 p-6"
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Music size={24} className="text-green-400" />
              {audio.title}
            </h3>
            <div className="relative rounded-xl overflow-hidden bg-black/20 p-4">
              <audio
                controls
                className="w-full"
                src={`/${audio.file}`}
              >
                Seu navegador não suporta o elemento de áudio.
              </audio>
            </div>
          </motion.div>
        ))}

        {/* Image Previews */}
        {images.map((image, index) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (videos.length + audios.length + index) * 0.1 }}
            className="lg:col-span-2 rounded-3xl bg-white/[0.02] border border-white/10 p-6"
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <ImageIcon size={24} className="text-blue-400" />
              {image.title}
            </h3>
            <div className="relative w-full h-[600px] rounded-xl overflow-hidden bg-black/20">
              <Image
                src={`/${image.file}`}
                alt={image.title}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// 4. FOOTER
const Footer = () => {
  return (
    <footer className="border-t border-white/10 pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent mb-4">
          Artefatos do NotebookLM
        </h3>
        <p className="text-gray-400 mb-6 text-sm">
          Organize e compartilhe seus estudos do NotebookLM
        </p>
        <div className="border-t border-white/5 pt-6 mt-6">
          <p className="text-gray-500 text-xs mb-2">
            Baseado no template{" "}
            <a
              href="https://github.com/araguaci/notebooklm-showcase"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 transition-colors"
            >
              notebooklm-showcase
            </a>
          </p>
          <p className="text-gray-500 text-xs">
            Criado por{" "}
            <a
              href="https://github.com/araguaci"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 transition-colors"
            >
              @araguaci
            </a>{" "}
            by{" "}
            <a
              href="https://artesdosul.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              @artesdosul
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- MAIN PAGE ---
export default function Page() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-orange-500/30">
      {/* Background Glows - Enhanced */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {mounted ? (
          <>
            <motion.div
              animate={{
                x: [0, 50, 0],
                y: [0, 30, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-[10%] -left-[10%] h-[40%] w-[40%] rounded-full bg-orange-500/10 blur-[120px]"
            />
            <motion.div
              animate={{
                x: [0, -40, 0],
                y: [0, -20, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-[20%] -right-[10%] h-[50%] w-[50%] rounded-full bg-blue-500/5 blur-[120px]"
            />
            <motion.div
              animate={{
                x: [0, 30, 0],
                y: [0, -40, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-[10%] left-[20%] h-[35%] w-[35%] rounded-full bg-purple-500/8 blur-[100px]"
            />
          </>
        ) : (
          <>
            <div className="absolute -top-[10%] -left-[10%] h-[40%] w-[40%] rounded-full bg-orange-500/10 blur-[120px]" />
            <div className="absolute top-[20%] -right-[10%] h-[50%] w-[50%] rounded-full bg-blue-500/5 blur-[120px]" />
            <div className="absolute bottom-[10%] left-[20%] h-[35%] w-[35%] rounded-full bg-purple-500/8 blur-[100px]" />
          </>
        )}
      </div>

      <div className="relative z-10">
        <Hero />
        <AboutSection />
        <MaterialsSection />
        <MediaPreview />
        <Footer />
      </div>
    </div>
  );
}

