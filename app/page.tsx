import Image from "next/image";
import { Lightbulb, Users, Blocks, Leaf, Target, UserRoundCheck, MessageCircle, ChevronRight, Printer, CheckCircle2 } from "lucide-react";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#000804] text-white flex flex-col font-sans overflow-x-hidden">
      
      {/* TOP NAVIGATION */}
      <nav className="w-full absolute top-0 z-50 py-8 px-6 lg:px-16 flex justify-between items-center max-w-[1600px] mx-auto left-0 right-0">
        <div className="flex flex-col gap-0.5 inline-block">
          <div className="flex items-center gap-1">
            <span className="text-[28px] lg:text-[32px] font-bold tracking-tight text-white font-montserrat leading-none flex items-center">
              C
              <div className="mx-0.5 mt-0.5 relative flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#ffde59]">
                  <path d="M12 18.5C15.5899 18.5 18.5 15.5899 18.5 12C18.5 8.41015 15.5899 5.5 12 5.5C8.41015 5.5 5.5 8.41015 5.5 12C5.5 15.5899 8.41015 18.5 12 18.5Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" fill="currentColor"/>
                  <path d="M12 2L12.5 4.5M12 22L11.5 19.5M2 12L4.5 11.5M22 12L19.5 12.5M4.92893 4.92893L6.6967 6.6967M19.0711 19.0711L17.3033 17.3033M4.92893 19.0711L6.6967 17.3033M19.0711 4.92893L17.3033 6.6967" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              DIY
            </span>
          </div>
          <span className="text-[8px] lg:text-[9px] tracking-[0.2em] text-white uppercase font-normal ml-0.5">Robótica Educativa</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] font-bold uppercase tracking-wider text-white">
          <a href="#sobre" className="hover:text-[#ffde59] transition-colors">Sobre</a>
          <a href="#metodologia" className="hover:text-[#ffde59] transition-colors">Metodologia</a>
          <a href="#beneficios" className="hover:text-[#ffde59] transition-colors">Benefícios</a>
          <a href="#estrutura" className="hover:text-[#ffde59] transition-colors">Estrutura</a>
          <a href="#escolas" className="hover:text-[#ffde59] transition-colors">Para Escolas</a>
          <a href="#contato" className="hover:text-[#ffde59] transition-colors">Contato</a>
        </div>
        
        <a href="#lead-form" className="hidden lg:flex items-center gap-2 bg-[#ffde59] hover:bg-[#e6c134] text-[#000804] px-6 py-3 rounded-full text-[11px] font-bold uppercase tracking-wide transition-colors">
          Falar com Especialista
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
        </a>
      </nav>

      {/* HERO SECTION MATCHING THE IMAGE */}
      <section className="relative w-full min-h-[75vh] flex flex-col justify-center pt-28 pb-8 lg:pt-32">
        {/* Background Image on the right side */}
        <div className="absolute top-0 right-0 w-full md:w-[70%] lg:w-[65%] h-full z-0 overflow-hidden">
          <Image
            src="https://i.postimg.cc/sgxZz31c/5560e90b-c8f9-4749-951d-9fa37d024ce3.png"
            alt="Alunos colaborando em um projeto de robótica educacional"
            fill
            className="object-cover object-[80%_center] md:object-[85%_center]"
            referrerPolicy="no-referrer"
            priority
          />
          {/* Gradients to fade smoothly into the dark background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#000804] via-[#000804]/80 to-transparent w-full md:w-[80%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000804] via-transparent to-transparent h-full" />
          <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#000804] to-transparent" />
        </div>

        {/* Diagonal Dark Left Panel Overlay to match the design's sharp cut */}
        <div className="absolute top-0 left-0 bottom-0 w-[55%] lg:w-[60%] bg-[#000804] hidden md:block z-0" style={{ clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0% 100%)' }}></div>
        
        {/* Subtle Tech Lines in Background (Simulated) */}
        <div className="absolute top-[15%] right-[30%] opacity-20 z-0 hidden lg:block pointer-events-none">
           <svg width="240" height="160" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M0 50L50 50L100 100L200 100L250 50L300 50" stroke="#5b9bb6" strokeWidth="1" strokeDasharray="4 4"/>
             <path d="M50 150L100 150L150 100L250 100L300 150" stroke="#ffde59" strokeWidth="1" strokeDasharray="4 4"/>
           </svg>
        </div>

        {/* Floating Top Right Badge */}
        <div className="absolute top-28 right-8 lg:right-16 z-20 bg-[#000804]/40 px-5 py-4 rounded-xl border border-white/20 shadow-2xl hidden md:flex flex-col items-start backdrop-blur-md">
          <p className="text-[9px] uppercase tracking-widest text-[#e2e8f0] font-medium mb-1">Inspirados pelo</p>
          <p className="text-[1.5rem] font-bold text-[#ffde59] uppercase leading-none mb-1.5 font-montserrat">Futuro</p>
          <p className="text-[8px] uppercase tracking-widest text-[#e2e8f0] font-medium leading-none mb-1 mt-1">Preparados para</p>
          <p className="text-[12px] font-bold text-[#5b9bb6] uppercase tracking-widest font-montserrat">Transformar</p>
        </div>

        <div className="relative z-10 w-full max-w-[1500px] mx-auto px-6 lg:px-16 flex flex-col justify-between flex-1 h-full">
          
          <div className="w-full lg:max-w-[55%] xl:max-w-[50%] flex flex-col pt-6 md:pt-12">
            
            {/* Headlines */}
            <div className="flex flex-col gap-1 relative z-20">
              <h1 className="text-[2.2rem] md:text-[2.75rem] lg:text-[3.2rem] font-bold leading-[1.05] tracking-tight font-montserrat text-white pb-1 max-w-2xl">
                Toda escola<br/>
                ensina conteúdo.<br/>
                <span className="text-[#ffde59]">Poucas desenvolvem<br/> criadores.</span>
              </h1>
              
              <div className="flex flex-col gap-4 mt-6">
                <p className="text-[13px] md:text-[15px] text-white leading-relaxed font-medium tracking-wide">
                  Os alunos do futuro não serão apenas consumidores de tecnologia. <br className="hidden md:block"/>
                  Serão <span className="text-[#ffde59]">criadores de soluções.</span>
                </p>
                <p className="text-[12px] md:text-[13px] text-[#cbd5e1] font-light max-w-lg leading-relaxed tracking-wide">
                  A CoDIY transforma robótica educacional em criatividade<br className="hidden md:block"/>
                  aplicada através de uma metodologia interdisciplinar,<br className="hidden md:block"/>
                  prática e sustentável.
                </p>
              </div>

              <a href="#lead-form" className="mt-8 bg-[#ffde59] hover:bg-[#e6c134] text-[#000804] font-bold uppercase tracking-wider py-3 px-6 rounded-lg w-max flex items-center gap-2 transition-all hover:scale-105 active:scale-95 text-[10px] lg:text-[11px] shadow-lg shadow-[#ffde59]/10">
                Quero conhecer a metodologia
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
              </a>
            </div>
          </div>

          {/* PILLARS 5 Items Inline AT THE BOTTOM OF HERO */}
          <div className="flex flex-wrap md:flex-nowrap items-start mt-12 mb-4 w-full lg:max-w-[85%] border-t border-white/5 pt-6">
            
            {/* Item 1 */}
            <div className="flex flex-col items-center md:items-start flex-1 min-w-[30%] md:min-w-0 pr-3 md:pr-6 relative">
              <Lightbulb className="w-7 h-7 text-[#ffde59] mb-2" strokeWidth={1} />
              <h4 className="text-[#ffde59] font-medium tracking-widest uppercase text-[9px] md:text-[10px] text-center md:text-left mb-0.5">Criatividade</h4>
              <p className="text-[#94a3b8] text-[9px] md:text-[10px] leading-tight text-center md:text-left">que se desenvolve</p>
              <div className="hidden md:block absolute right-0 top-1 bottom-1 w-px bg-white/10"></div>
            </div>
            
            {/* Item 2 */}
            <div className="flex flex-col items-center md:items-start flex-1 min-w-[30%] md:min-w-0 px-3 md:px-6 relative">
              <Users className="w-7 h-7 text-[#5b9bb6] mb-2" strokeWidth={1} />
              <h4 className="text-white font-medium tracking-widest uppercase text-[9px] md:text-[10px] text-center md:text-left mb-0.5">Protagonismo</h4>
              <p className="text-[#94a3b8] text-[9px] md:text-[10px] leading-tight text-center md:text-left">que transforma</p>
              <div className="hidden md:block absolute right-0 top-1 bottom-1 w-px bg-white/10"></div>
            </div>

            {/* Item 3 */}
            <div className="flex flex-col items-center md:items-start flex-1 min-w-[30%] md:min-w-0 px-3 md:px-6 relative">
              <Blocks className="w-7 h-7 text-[#c1d5d6] mb-2" strokeWidth={1} />
              <h4 className="text-[#c1d5d6] font-medium tracking-widest uppercase text-[9px] md:text-[10px] text-center md:text-left mb-0.5">Aprendizagem</h4>
              <p className="text-[#94a3b8] text-[9px] md:text-[10px] leading-tight text-center md:text-left">interdisciplinar e prática</p>
              <div className="hidden md:block absolute right-0 top-1 bottom-1 w-px bg-white/10"></div>
            </div>

            {/* Item 4 */}
            <div className="flex flex-col items-center md:items-start flex-1 min-w-[45%] md:min-w-0 px-3 md:px-6 relative">
              <Leaf className="w-7 h-7 text-[#a6a6a6] mb-2" strokeWidth={1} />
              <h4 className="text-[#a6a6a6] font-medium tracking-widest uppercase text-[9px] md:text-[10px] text-center md:text-left mb-0.5">Sustentabilidade</h4>
              <p className="text-[#94a3b8] text-[9px] md:text-[10px] leading-tight text-center md:text-left">que inspira escolhas</p>
              <div className="hidden md:block absolute right-0 top-1 bottom-1 w-px bg-white/10"></div>
            </div>

            {/* Item 5 */}
            <div className="flex flex-col items-center md:items-start flex-1 min-w-[45%] md:min-w-0 pl-3 md:pl-6">
              <Printer className="w-7 h-7 text-[#5b9bb6] mb-2" strokeWidth={1} />
              <h4 className="text-[#5b9bb6] font-medium tracking-widest uppercase text-[9px] md:text-[10px] text-center md:text-left mb-0.5">Inovação</h4>
              <p className="text-[#94a3b8] text-[9px] md:text-[10px] leading-tight text-center md:text-left">impressora 3D inclusa</p>
            </div>

          </div>

        </div>
      </section>

      {/* BLOCO 1 E 2 - DESAFIO E DIFERENCIAL */}
      <section id="sobre" className="w-full bg-[#000804] py-20 px-6 lg:px-16 relative z-20 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Bloco 1 */}
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 text-[#ffde59] font-bold tracking-wider uppercase text-sm mb-2">
              <div className="w-2 h-2 rounded-full bg-[#5b9bb6]" />
              O Novo Desafio da Educação
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat leading-tight">
              O futuro exige muito mais do que <span className="text-[#5b9bb6]">ensino tradicional.</span>
            </h2>
            <div className="text-slate-300 flex flex-col gap-4 leading-relaxed font-light">
              <p>
                Em um mundo cada vez mais tecnológico, as escolas precisam desenvolver alunos capazes de:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 font-medium text-slate-200">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[#ffde59] shrink-0"/> criar</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[#ffde59] shrink-0"/> resolver problemas</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[#ffde59] shrink-0"/> trabalhar em equipe</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[#ffde59] shrink-0"/> pensar de forma crítica</li>
                <li className="flex items-center gap-2 sm:col-span-2"><CheckCircle2 className="w-5 h-5 text-[#ffde59] shrink-0"/> transformar ideias em soluções</li>
              </ul>
              <p className="mt-2 text-white font-medium border-l-2 border-[#ffde59] pl-4">
                A CoDIY ajuda instituições de ensino a desenvolver essas competências através da robótica educacional aplicada à criatividade e protagonismo estudantil.
              </p>
            </div>
          </div>

          {/* Bloco 2 */}
          <div className="bg-[#000804] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#5b9bb6]/20 to-transparent rounded-bl-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#ffde59]/10 to-transparent rounded-tr-full pointer-events-none" />
            
            <div className="relative z-10 inline-flex items-center gap-2 text-[#5b9bb6] font-bold tracking-wider uppercase text-sm mb-6">
              <div className="w-2 h-2 rounded-full bg-[#ffde59]" />
              Diferencial da CoDIY
            </div>
            <h2 className="relative z-10 text-2xl md:text-3xl font-bold font-montserrat leading-tight mb-6">
              Muito além de kits de robótica.
            </h2>
            <div className="relative z-10 text-slate-300 font-light leading-relaxed flex flex-col gap-4">
              <p>
                Nossa metodologia foi desenvolvida para transformar tecnologia em aprendizagem prática e significativa.
              </p>
              <p className="text-lg font-medium text-white border-l-2 border-[#5b9bb6] pl-4 my-2">
                Aqui, os alunos não apenas reproduzem projetos:<br/>
                <span className="text-[#ffde59]">eles criam soluções próprias.</span>
              </p>
              <p>Cada atividade estimula:</p>
              <div className="flex flex-wrap gap-2 mt-1">
                {['Criatividade', 'Autonomia', 'Pensamento Interdisciplinar', 'Colaboração', 'Protagonismo'].map((item, i) => (
                  <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BLOCO 3 - COMO FUNCIONA */}
      <section id="metodologia" className="w-full bg-[#000804] py-20 px-6 lg:px-16 relative z-20">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center">
          <div className="text-center mb-16 max-w-3xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-montserrat leading-tight">
              Uma metodologia feita para<br/>
              <span className="text-[#ffde59]">desenvolver alunos criadores.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {/* Card 1 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <Blocks className="w-10 h-10 text-purple-400 mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-bold text-white mb-3">Interdisciplinaridade</h3>
              <p className="text-slate-400 font-light leading-relaxed">Conecta tecnologia, criatividade e aprendizagem prática em diferentes áreas do conhecimento.</p>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <Leaf className="w-10 h-10 text-emerald-400 mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-bold text-white mb-3">Sustentabilidade</h3>
              <p className="text-slate-400 font-light leading-relaxed">Utilização de materiais recicláveis e acessíveis na construção dos projetos.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <Lightbulb className="w-10 h-10 text-[#ffde59] mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-bold text-white mb-3">Projetos Autorais</h3>
              <p className="text-slate-400 font-light leading-relaxed">Cada aluno desenvolve soluções únicas com identidade própria.</p>
            </div>

            {/* Card 4 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors lg:col-span-1 lg:col-start-1 lg:translate-x-1/2">
              <Users className="w-10 h-10 text-[#5b9bb6] mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-bold text-white mb-3">Formação de Professores</h3>
              <p className="text-slate-400 font-light leading-relaxed">Treinamento completo para implementação da metodologia dentro da escola.</p>
            </div>

            {/* Card 5 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors lg:col-span-1 lg:col-start-2 lg:translate-x-1/2">
              <Printer className="w-10 h-10 text-amber-400 mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-bold text-white mb-3">Impressora 3D Inclusa</h3>
              <p className="text-slate-400 font-light leading-relaxed">Mais inovação e possibilidades criativas para a instituição.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 4 E 5 - BENEFÍCIOS E POSICIONAMENTO */}
      <section id="beneficios" className="w-full bg-[#000804] py-20 px-6 lg:px-16 relative z-20 border-y border-white/5">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Bloco 4 */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 text-[#ffde59] font-bold tracking-wider uppercase text-sm mb-6">
              <div className="w-2 h-2 rounded-full bg-[#ffde59]" />
              Benefícios para a Escola
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat leading-tight mb-8">
              O que a sua escola ganha<br/> com a CoDIY?
            </h2>
            <ul className="flex flex-col gap-4">
              {[
                "Alunos mais engajados",
                "Aprendizagem prática e criativa",
                "Desenvolvimento de competências do futuro",
                "Diferenciação pedagógica",
                "Fortalecimento da percepção de inovação da escola",
                "Metodologia com aplicação real em sala de aula",
                "Formação e suporte para educadores"
              ].map((benefit, i) => (
                <li key={i} className="flex items-start gap-4 hover:translate-x-2 transition-transform cursor-default">
                  <div className="w-6 h-6 mt-0.5 rounded-full bg-[#ffde59]/20 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#ffde59]" />
                  </div>
                  <span className="text-slate-200 font-medium md:text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bloco 5 */}
          <div className="order-1 lg:order-2 bg-gradient-to-br from-[#000804] to-[#051020] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffde59] opacity-[0.03] rounded-full blur-3xl pointer-events-none" />
            
            <div className="inline-flex items-center gap-2 text-[#5b9bb6] font-bold tracking-wider uppercase text-sm mb-6">
              <div className="w-2 h-2 rounded-full bg-[#5b9bb6]" />
              Posicionamento
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-montserrat leading-tight mb-6">
              Mais do que ensinar tecnologia.
            </h2>
            <div className="text-slate-300 font-light leading-relaxed flex flex-col gap-6">
              <p>
                A CoDIY acredita que o futuro da educação está na formação de alunos protagonistas, criativos e preparados para transformar o mundo através da tecnologia.
              </p>
              <div className="bg-white/5 border-l-4 border-[#5b9bb6] p-6 rounded-r-xl">
                <p className="text-white font-medium">Nossa missão é ajudar escolas a desenvolver:</p>
                <p className="text-[#5b9bb6] font-bold text-lg mt-2 uppercase tracking-wide">
                  criatividade aplicada, pensamento crítico e protagonismo estudantil.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* LEAD CAPTURE FORM SECTION */}
      <section id="contato" className="w-full bg-[#000804] px-6 py-16 md:py-24 relative z-20">
         <div className="max-w-4xl mx-auto bg-white rounded-[2rem] p-8 md:p-12 text-slate-900 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#ffde59]/20 to-transparent rounded-bl-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[#5b9bb6]/10 to-transparent rounded-tr-full pointer-events-none" />
            
            <div className="mb-10 relative z-10 text-center max-w-2xl mx-auto">
              <h3 className="text-3xl font-bold font-montserrat tracking-tight text-[#000804] mb-4">
                Prepare seus alunos para o futuro tecnológico e humano.
              </h3>
              <p className="text-slate-600 font-medium text-base">
                Conheça a metodologia da CoDIY e descubra como transformar criatividade em protagonismo dentro da sua escola.
              </p>
            </div>

            <form className="flex flex-col gap-5 relative z-10 max-w-2xl mx-auto">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500">Nome Completo</label>
                <input 
                  type="text" 
                  id="name"
                  placeholder="Seu nome"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none focus:border-[#5b9bb6] focus:ring-1 focus:ring-[#ffde59] transition-all text-slate-900"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="school" className="text-xs font-bold uppercase tracking-wider text-slate-500">Nome da Escola</label>
                <input 
                  type="text" 
                  id="school"
                  placeholder="Instituição de ensino"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none focus:border-[#5b9bb6] focus:ring-1 focus:ring-[#ffde59] transition-all text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="role" className="text-xs font-bold uppercase tracking-wider text-slate-500">Cargo</label>
                  <select 
                    id="role"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none focus:border-[#5b9bb6] focus:ring-1 focus:ring-[#ffde59] transition-all text-slate-700"
                  >
                    <option value="">Selecione...</option>
                    <option value="diretor">Diretor(a)</option>
                    <option value="coordenador">Coordenador(a)</option>
                    <option value="professor">Professor(a)</option>
                    <option value="mantenedor">Mantenedor(a)</option>
                    <option value="outros">Outros</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="whatsapp" className="text-xs font-bold uppercase tracking-wider text-slate-500">WhatsApp</label>
                  <input 
                    type="tel" 
                    id="whatsapp"
                    placeholder="(00) 00000-0000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none focus:border-[#5b9bb6] focus:ring-1 focus:ring-[#ffde59] transition-all text-slate-900"
                  />
                </div>
              </div>

              <button 
                type="button"
                className="mt-6 w-full bg-[#000804] hover:bg-[#111111] text-white rounded-xl py-5 flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-wide transition-colors group shadow-lg shadow-[#000804]/20"
              >
                Quero conhecer a metodologia
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#ffde59]" />
              </button>
            </form>
          </div>
      </section>
      
      <footer className="w-full py-12 px-6 text-center mt-auto bg-[#051020] relative z-20 flex flex-col items-center gap-10">
        <div className="flex flex-col gap-3">
          <p className="text-white font-bold tracking-widest uppercase font-montserrat text-lg">
            Co<span className="text-[#ffde59]">DIY</span> — Robótica Educativa
          </p>
          <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
            Tecnologia, criatividade e protagonismo para desenvolver alunos preparados para o futuro.
          </p>
        </div>
        
        <div className="flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-white">Niara Marketing</p>
          <p className="text-[10px] uppercase tracking-widest text-[#5b9bb6]">Estratégia • Performance • Resultados</p>
        </div>
      </footer>
    </main>
  );
}
