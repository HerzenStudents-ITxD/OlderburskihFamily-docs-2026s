import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/OlderburskihFamily-docs-2026s/blog',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog', 'adb'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/archive',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/archive', '39c'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/authors',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/authors', 'f29'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/authors/all-sebastien-lorber-articles', '84f'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/authors/yangshun',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/authors/yangshun', '252'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/first-blog-post',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/first-blog-post', '96f'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/long-blog-post',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/long-blog-post', '86f'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/mdx-blog-post',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/mdx-blog-post', '3f1'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/tags',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/tags', '23b'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/tags/docusaurus',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/tags/docusaurus', '02b'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/tags/facebook',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/tags/facebook', '438'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/tags/hello',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/tags/hello', 'c2a'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/tags/hola',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/tags/hola', 'b91'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/blog/welcome',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/blog/welcome', '0d3'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/markdown-page',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/markdown-page', '3b0'),
    exact: true
  },
  {
    path: '/OlderburskihFamily-docs-2026s/docs',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/docs', '5db'),
    routes: [
      {
        path: '/OlderburskihFamily-docs-2026s/docs',
        component: ComponentCreator('/OlderburskihFamily-docs-2026s/docs', 'db0'),
        routes: [
          {
            path: '/OlderburskihFamily-docs-2026s/docs',
            component: ComponentCreator('/OlderburskihFamily-docs-2026s/docs', '8ed'),
            routes: [
              {
                path: '/OlderburskihFamily-docs-2026s/docs/brd-srs',
                component: ComponentCreator('/OlderburskihFamily-docs-2026s/docs/brd-srs', '869'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/OlderburskihFamily-docs-2026s/docs/events_api',
                component: ComponentCreator('/OlderburskihFamily-docs-2026s/docs/events_api', '758'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/OlderburskihFamily-docs-2026s/docs/intro',
                component: ComponentCreator('/OlderburskihFamily-docs-2026s/docs/intro', 'b2f'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/OlderburskihFamily-docs-2026s/',
    component: ComponentCreator('/OlderburskihFamily-docs-2026s/', 'eab'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
