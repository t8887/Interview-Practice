// Generates the simple (1:1) part of _meta/restructure/moves.json from Part 5.2. Merges, splits and conversions are appended by their own steps.
import fs from 'node:fs';
import { ROOT } from '../lib/git.mjs';

const C = '12-Company/';
const simple = [
  ['the-keel.md', '_meta/the-keel.md'],
  ['04-React/08-testing.md', '04-React/07-testing.md'],
  ['06-SQL-MySQL-MongoDB/COMPATIBILITY.md', '06-SQL-MySQL-MongoDB/06-mysql-8-4-lts-compatibility.md'],
  ['06-SQL-MySQL-MongoDB/MIGRATION_NOTES.md', '06-SQL-MySQL-MongoDB/playground/migration-notes.md'],
  ['07-System-Design/in-depth/01-system-design-interview-prep.md', '07-System-Design/05-deep-dives/README.md'],
  ...['01-networking-basics', '02-scalability', '03-databases', '04-caching', '05-system-architecture', '06-message-queues', '07-reliability-and-availability', '08-classic-design-problems']
    .map((n) => [`07-System-Design/in-depth/${n}.md`, `07-System-Design/05-deep-dives/${n}.md`]),
  [C + 'INDEX.md', C + 'README.md'],
  [C + 'bolttech-multivision-interview-prep.md', C + 'bolttech-multivision/README.md'],
  [C + 'citiustech-L1-interview-prep.md', C + 'citiustech-l1/README.md'],
  [C + 'coforge-tech-lead/coforge-prep.md', C + 'coforge-tech-lead/README.md'],
  [C + 'deloitte-interview-prep.md', C + 'deloitte/README.md'],
  [C + 'deloitte-cyber-1hour-cram.md', C + 'deloitte/cyber-1-hour-cram.md'],
  [C + 'encora-L2-backend-engineer.md', C + 'encora-l2-backend/README.md'],
  [C + 'EY-HDFC-Ergo-Apigee/interview-prep.md', C + 'ey-hdfc-ergo-apigee/README.md'],
  [C + 'guardian-india/guardian-prep.md', C + 'guardian-india/README.md'],
  [C + 'HCLTech_MERN_Interview_Prep.md', C + 'hcltech-mern/README.md'],
  [C + 'infosys-L2-interview-prep.md', C + 'infosys-l2/README.md'],
  [C + 'kaiser-permanente-node-fullstack.md', C + 'kaiser-permanente/README.md'],
  [C + 'metron-security-doselect-prep.md', C + 'metron-security/README.md'],
  [C + 'particle41/P41.md', C + 'particle41/technical-interview-prep.md'],
  [C + 'persistent-aws-backend-developer.md', C + 'persistent-aws-backend/README.md'],
  [C + 'tcs-L2-hr-preparation.md', C + 'tcs-l2-hr/README.md'],
  [C + 'teksystems-hsbc/teksystems-hsbc-nodejs-backend.md', C + 'teksystems-hsbc/nodejs-backend-guide.md'],
  [C + 'voyatek/voyatek-senior-node-developer-prep.md', C + 'voyatek/README.md'],
  ['14-Design-Patterns/fundamentals/solid-principles.md', '14-Design-Patterns/01-fundamentals/01-solid-principles.md'],
  ['14-Design-Patterns/fundamentals/dry-kiss-yagni.md', '14-Design-Patterns/01-fundamentals/02-dry-kiss-yagni.md'],
  ['14-Design-Patterns/fundamentals/coupling-vs-cohesion.md', '14-Design-Patterns/01-fundamentals/03-coupling-vs-cohesion.md'],
  ['14-Design-Patterns/fundamentals/composition-vs-inheritance.md', '14-Design-Patterns/01-fundamentals/04-composition-vs-inheritance.md'],
  ['14-Design-Patterns/fundamentals/anti-patterns.md', '14-Design-Patterns/01-fundamentals/05-anti-patterns.md'],
  ['14-Design-Patterns/creational/singleton/README.md', '14-Design-Patterns/02-creational/01-singleton.md'],
  ['14-Design-Patterns/creational/factory/README.md', '14-Design-Patterns/02-creational/02-factory.md'],
  ...['compute', 'storage', 'databases', 'networking', 'messaging-integration', 'iac-devops', 'security', 'analytics-search']
    .map((n, i) => [`15-AWS-Services/${n}.md`, `15-AWS-Services/0${i + 1}-${n}.md`]),
  ['17-CS-Fundamentals/os/README.md', '17-CS-Fundamentals/01-os/README.md'],
  ['17-CS-Fundamentals/networking/README.md', '17-CS-Fundamentals/02-networking/README.md'],
  ['17-CS-Fundamentals/database-internals/README.md', '17-CS-Fundamentals/03-database-internals/README.md'],
  ['20-Redis-OpenSearch/redis/README.md', '20-Redis-OpenSearch/01-redis/README.md'],
  ['20-Redis-OpenSearch/opensearch/README.md', '20-Redis-OpenSearch/02-opensearch/README.md'],
];
const moves = simple.map(([f, t]) => ({ kind: 'move', from: [f], to: [t] }));
fs.writeFileSync(`${ROOT}/_meta/restructure/moves.json`, JSON.stringify(moves, null, 1));
console.log(`${moves.length} simple moves written`);
