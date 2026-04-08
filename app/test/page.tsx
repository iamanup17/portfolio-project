"use client";

import React, { useState } from "react";
//  @ts-ignore
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// @ts-ignore
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

import { ThemeToggle } from "../components/theme-toggle";
import { ThemeProvider } from "../components/theme-provider";
import { general } from "../static/data/generalData";
import { newJs } from "../static/data";
import { html } from "../static/data/htmlData";
import { css } from "../static/data/cssData";
import { jscoding } from "../static/data/jsData";
import { react, reactCoding } from "../static/data/reactData";
import { next } from "../static/data/nextData";

const qnaData: any = [
  ...general,
  ...newJs,
  ...html,
  ...css,
  ...react,
  ...next,
  ...jscoding,
  ...reactCoding,
];

const allCategories = Array.from(
  new Set(qnaData.map((item: any) => item.category))
);
allCategories.unshift("All");

export default function Test() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    scrollToTop();
  };

  const filteredData = qnaData.filter((item: any) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const grouped = filteredData.reduce((acc: any, item: any) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-4 py-2">
        <div className="max-w-5xl mx-auto space-y-2 relative mb-8">
          {/* Theme Toggle Button - Fixed to top right */}
          <div className="fixed bottom-7 right-2 z-50 bg-white dark:bg-gray-700 p-2 rounded-full shadow-md border dark:border-gray-600">
            <ThemeToggle />
          </div>

          {/* Search Bar */}
          <div className="sticky top-0 bg-white dark:bg-gray-900 py-2 z-10 shadow-sm">
            <input
              type="text"
              placeholder="Search questions (e.g. 'hike in salary')"
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-6 sticky top-16 bg-white dark:bg-gray-900 py-2 z-10 shadow-sm">
            {allCategories.map((category: any) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-indigo-600 text-white"
                    : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-300 dark:border-gray-600"
                }`}
                onClick={() => handleCategoryClick(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Questions List */}
          {Object.keys(grouped).length > 0 ? (
            Object.entries(grouped).map(([category, items]: any, catIdx) => (
              <div key={category}>
                <h2 className="text-2xl font-bold text-indigo-700 dark:text-indigo-400 mb-6 border-b border-gray-200 dark:border-gray-700 pb-1 py-2">
                  {category} Questions ({items.length})
                </h2>

                <div className="space-y-6">
                  {items.map((item: any, index: number) => (
                    <div
                      key={index}
                      className="bg-white dark:bg-gray-800 p-2 sm:p-4 md:p-6 rounded-xl shadow-md space-y-4 hover:shadow-lg transition-shadow"
                    >
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                        {index + 1}. {item.question}
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                        {item.answer}
                      </p>
                      {item.code && (
                        <div className="rounded-lg overflow-hidden shadow-sm">
                          <div className="bg-[#1e1e1e] text-white text-sm font-mono px-4 py-2 border-b border-gray-700">
                            example.js
                          </div>
                          <SyntaxHighlighter
                            language="javascript"
                            style={vscDarkPlus}
                            customStyle={{
                              margin: 0,
                              padding: "1rem",
                              fontSize: "1.1rem",
                              lineHeight: "1.5",
                            }}
                            showLineNumbers
                          >
                            {item.code}
                          </SyntaxHighlighter>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No questions found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </div>
    </ThemeProvider>
  );
}
