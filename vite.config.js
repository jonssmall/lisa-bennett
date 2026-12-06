import { defineConfig } from 'vite'
import handlebars from 'vite-plugin-handlebars'
import { resolve } from 'path'

// Custom Handlebars helpers
const handlebarsHelpers = {
  uppercase: (str) => str.toUpperCase(),
  formatDate: (date) => new Date(date).toLocaleDateString(),
  eq: (a, b) => a === b,
  or: (a, b) => a || b
}

// Base path and public URL come from the environment so the same source can be
// served from a custom domain (defaults) or a GitHub Pages project path.
const basePath = process.env.BASE_PATH || '/'
const siteUrl = process.env.SITE_URL || 'https://www.lisabennettforassembly.com/'
const robots = process.env.ROBOTS || 'index,follow'

// https://vitejs.dev/config/
export default defineConfig({
  base: basePath,
  assetsInclude: ['**/*.xml', '**/*.txt'],
  plugins: [
    handlebars({
      partialDirectory: './partials',
      context: (pagePath) => {
        // Base context for all pages
        const baseContext = {
          // Campaign Information
          candidateName: 'Lisa Bennett',
          office: 'Assembly - LD9',
          slogan: 'A New Direction for Ocean County',
          electionDate: 'November 4, 2025',
          
          // Site Information
          title: 'Lisa Bennett for Assembly District 9',
          description: 'Experienced leadership and innovative solutions for Ocean County. Vote Lisa Bennett for Assembly - Working Together for Ocean County.',
          author: 'Bennett Campaign Team',
          year: new Date().getFullYear(),
          version: '1.0.0',
          environment: 'development',
          
          // SEO Variables
          siteUrl,
          basePath,
          robots,
          canonical_path: '',
          
          // Campaign Details
          experience: '20+ years of public service',
          priorities: ['Healthcare Access', 'Education Funding', 'Environmental Protection', 'Economic Development'],
          campaignEmail: 'lisabennettforassembly@gmail.com',
          
          // Social Media
          facebook: 'BennettForAssembly',
          twitter: '@BennettLD9',
          instagram: 'bennettforassembly'
        };

        if (pagePath.includes('issues/index.html')) {
          return {
            ...baseContext,
            title: 'Issues & Platform - Lisa Bennett for Assembly District 9',
            description: 'Lisa Bennett\'s platform for Assembly District 9: Healthcare Access, Education Funding, Environmental Protection, and Economic Development. Innovative solutions for Ocean County.',
            canonical_path: 'issues/'
          };
        }

        if (pagePath.includes('endorsements/index.html')) {
          return {
            ...baseContext,
            title: 'Endorsements - Lisa Bennett for Assembly District 9',
            description: 'Community leaders and organizations endorsing Lisa Bennett for New Jersey Assembly Legislative District 9. Trusted leadership for Ocean County.',
            canonical_path: 'endorsements/'
          };
        }

        if (pagePath.includes('district/index.html')) {
          return {
            ...baseContext,
            title: 'Legislative District 9 - Lisa Bennett for Assembly',
            description: 'Learn about New Jersey Legislative District 9, the communities we serve, and the key issues facing Ocean County residents.',
            canonical_path: 'district/'
          };
        }

        // Default context for homepage
        return {
          ...baseContext,
          title: 'Lisa Bennett for New Jersey Assembly District 9 - Working Together for Ocean County',
          description: 'Vote Lisa Bennett for New Jersey Assembly Legislative District 9. Experienced leadership, innovative solutions.',
          canonical_path: ''
        };
      },
      helpers: handlebarsHelpers
    }),
  ],
  server: {
    port: 3000,
    open: true,
    host: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        endorsements: resolve(__dirname, 'endorsements/index.html'),
        issues: resolve(__dirname, 'issues/index.html'),
        district: resolve(__dirname, 'district/index.html'),
      }
    }
  }
})
