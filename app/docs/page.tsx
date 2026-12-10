'use client';

import React, { useState } from 'react';
import { useBwp } from '@/lib/bwp-context';
import { DOCUMENTATION_ARTICLES } from '@/lib/bwp-catalog';
import { Search, BookOpen, ArrowRight } from 'lucide-react';

export default function DocumentationCenterPage() {
  const { locale } = useBwp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState<string>(DOCUMENTATION_ARTICLES[0].id);

  const categories = [
    'Getting Started',
    'Design Studio',
    'Network Engineering',
    'Security Infrastructure',
    'Project Documentation',
    'Troubleshooting',
  ];

  const filteredArticles = DOCUMENTATION_ARTICLES.filter((art) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const title = (locale === 'es' ? art.titleEs : art.titleEn).toLowerCase();
    const sum = (locale === 'es' ? art.summaryEs : art.summaryEn).toLowerCase();
    return title.includes(q) || sum.includes(q) || art.categoryEn.toLowerCase().includes(q);
  });

  const activeArticle =
    filteredArticles.find((a) => a.id === selectedArticleId) ??
    filteredArticles[0] ??
    DOCUMENTATION_ARTICLES[0];

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#34483B]">
              BWP TECHNICAL DOCUMENTATION CENTER
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
              {locale === 'es' ? 'Centro de documentación técnica' : 'Technical Documentation Center'}
            </h1>
            <p className="text-sm text-[#59645D] max-w-2xl">
              {locale === 'es'
                ? 'Manuales oficiales de instalación, editor 2D/3D, ingeniería de redes, cálculo PoE, mapas RF, seguridad electrónica y exportación de entregables.'
                : 'Official guides covering installation, 2D/3D studio editors, network engineering, PoE budgeting, RF heatmaps, electronic security, and deliverable exports.'}
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="doc-search" className="sr-only">
              {locale === 'es' ? 'Buscar en la documentación' : 'Search documentation'}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#59645D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="doc-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={locale === 'es' ? 'Buscar PoE, RF, SQLite, 3D...' : 'Search PoE, RF, SQLite, 3D...'}
                className="w-full rounded-lg border border-[#E1E7DF] bg-white pl-10 pr-4 py-2.5 text-xs text-[#212824] focus:outline-none focus:border-[#212824]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4 space-y-6 rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-5">
            {categories.map((cat) => {
              const items = filteredArticles.filter((a) => a.categoryEn === cat);
              if (items.length === 0) return null;
              return (
                <div key={cat} className="space-y-2">
                  <div className="text-xs font-mono font-bold text-[#34483B] uppercase">
                    {cat}
                  </div>
                  <div className="space-y-1">
                    {items.map((item) => {
                      const active = item.id === activeArticle.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedArticleId(item.id)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[#212824] text-[#CBF780] font-semibold'
                              : 'text-[#212824] hover:bg-white'
                          }`}
                        >
                          <span className="truncate">{locale === 'es' ? item.titleEs : item.titleEn}</span>
                          <span className="text-[10px] font-mono shrink-0">{item.version}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </aside>

          {/* Article Content + Table of Contents */}
          <div className="lg:col-span-8 space-y-6">
            <article className="rounded-xl border border-[#E1E7DF] bg-white p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E1E7DF] text-xs font-mono text-[#59645D]">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#34483B]" />
                  <span>{activeArticle.categoryEn}</span>
                </div>
                <span className="text-[#212824] font-semibold">
                  {locale === 'es' ? `Versión del software: ${activeArticle.version}` : `Software Version: ${activeArticle.version}`}
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-[#212824]">
                  {locale === 'es' ? activeArticle.titleEs : activeArticle.titleEn}
                </h2>
                <p className="text-sm text-[#59645D] leading-relaxed">
                  {locale === 'es' ? activeArticle.summaryEs : activeArticle.summaryEn}
                </p>
              </div>

              {/* Table of contents */}
              <div className="rounded-lg bg-[#F8FAF7] border border-[#E1E7DF] p-4 space-y-2">
                <div className="text-xs font-mono font-semibold text-[#212824]">
                  {locale === 'es' ? 'ÍNDICE DE CONTENIDO DEL ARTÍCULO' : 'ARTICLE TABLE OF CONTENTS'}
                </div>
                <ul className="space-y-1 text-xs text-[#34483B]">
                  {activeArticle.sections.map((sec, idx) => (
                    <li key={idx}>
                      {locale === 'es' ? sec.headingEs : sec.headingEn}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6 pt-2">
                {activeArticle.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="text-base font-bold text-[#212824]">
                      {locale === 'es' ? sec.headingEs : sec.headingEn}
                    </h3>
                    <p className="text-sm text-[#59645D] leading-relaxed">
                      {locale === 'es' ? sec.bodyEs : sec.bodyEn}
                    </p>
                  </div>
                ))}
              </div>

              {/* Next article navigation */}
              <div className="pt-6 border-t border-[#E1E7DF] flex items-center justify-between">
                <span className="text-xs text-[#59645D]">
                  BWP InfraDesign Studio Official Documentation ({activeArticle.version})
                </span>
                {DOCUMENTATION_ARTICLES.map((art, i) => {
                  if (art.id !== activeArticle.id) return null;
                  const nextArt = DOCUMENTATION_ARTICLES[(i + 1) % DOCUMENTATION_ARTICLES.length];
                  return (
                    <button
                      key={nextArt.id}
                      type="button"
                      onClick={() => setSelectedArticleId(nextArt.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#212824] hover:text-[#34483B]"
                    >
                      <span>
                        {locale === 'es' ? 'Siguiente artículo:' : 'Next article:'}{' '}
                        {locale === 'es' ? nextArt.titleEs : nextArt.titleEn}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
