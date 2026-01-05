import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug',
    component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug', 'd8d'),
    exact: true
  },
  {
    path: '/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/config',
    component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/config', '152'),
    exact: true
  },
  {
    path: '/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/content',
    component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/content', '929'),
    exact: true
  },
  {
    path: '/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/globalData',
    component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/globalData', '49b'),
    exact: true
  },
  {
    path: '/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/metadata',
    component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/metadata', '304'),
    exact: true
  },
  {
    path: '/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/registry',
    component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/registry', '2b4'),
    exact: true
  },
  {
    path: '/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/routes',
    component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/__docusaurus/debug/routes', '4da'),
    exact: true
  },
  {
    path: '/physical_ai_book_with_rag_chatbot_updated/',
    component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/', '29b'),
    routes: [
      {
        path: '/physical_ai_book_with_rag_chatbot_updated/',
        component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/', '5cd'),
        routes: [
          {
            path: '/physical_ai_book_with_rag_chatbot_updated/',
            component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/', 'e22'),
            routes: [
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/chapter-02-hardware',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/chapter-02-hardware', '96f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/chapter-03-ros2',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/chapter-03-ros2', 'fd0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/chapter-04-vision',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/chapter-04-vision', '5a0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/chapter-05-control',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/chapter-05-control', 'f55'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/chapter-06-ai-integration',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/chapter-06-ai-integration', '9e0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/chapter-07-navigation',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/chapter-07-navigation', '178'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/chapter-08-ethics',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/chapter-08-ethics', '415'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/conclusion',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/conclusion', '71e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/intro',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/intro', '68e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical_ai_book_with_rag_chatbot_updated/',
                component: ComponentCreator('/physical_ai_book_with_rag_chatbot_updated/', 'd36'),
                exact: true
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
