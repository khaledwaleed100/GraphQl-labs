// data.js

export let users = [
  { id: '1', name: 'Khaled Ziad', email: 'khaled@example.com' },
  { id: '2', name: 'Karim Mohamed', email: 'karim@example.com' },
  { id: '3', name: 'Zeyad Mohamed', email: 'zeyad@example.com' }
];

export let posts = [
  { id: '1', title: 'State Management in PWAs', content: 'Tips for building a Football Manager App.', authorId: '1' },
  { id: '2', title: 'GraphQL vs REST', content: 'Why GraphQL is great for full-stack development.', authorId: '2' },
  { id: '3', title: 'Upper-Lower Gym Splits', content: 'How to balance lifting with football training.', authorId: '1' }
];

export let comments = [
  { id: '1', text: 'Great insights on the PWA!', postId: '1', authorId: '2' },
  { id: '2', text: 'I need to try that gym split.', postId: '3', authorId: '3' },
  { id: '3', text: 'Very helpful, thanks!', postId: '2', authorId: '1' }
];