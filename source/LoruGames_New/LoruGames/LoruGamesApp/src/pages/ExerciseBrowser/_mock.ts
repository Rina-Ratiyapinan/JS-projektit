// eslint-disable-next-line import/no-extraneous-dependencies
import type { Request, Response } from 'express';
import type { ExerciseDataType } from '../../globalDataTypes.d';

const titles = [
  'Ensimmäisen luokan matikka plus laskut'
];
const avatars = [
  'https://gw.alipayobjects.com/zos/rmsportal/WdGqmHpayyMjiEhcKoVE.png', // Alipay
  'https://gw.alipayobjects.com/zos/rmsportal/zOsKZmFRdUtvpqCImOVY.png', // Angular
  'https://gw.alipayobjects.com/zos/rmsportal/dURIMkkrRFpPgTuzkwnB.png', // Ant Design
  'https://gw.alipayobjects.com/zos/rmsportal/sfjbOqnsXXJgNCjCzDBL.png', // Ant Design Pro
  'https://gw.alipayobjects.com/zos/rmsportal/siCrBXXhmvTQGWPNLBow.png', // Bootstrap
  'https://gw.alipayobjects.com/zos/rmsportal/kZzEzemZyKLKFsojXItE.png', // React
  'https://gw.alipayobjects.com/zos/rmsportal/ComBAopevLwENQdKWiIn.png', // Vue
  'https://gw.alipayobjects.com/zos/rmsportal/nxkuOJlFJuAUhzlMTCEe.png', // Webpack
];

const covers = [
  'https://gw.alipayobjects.com/zos/rmsportal/uMfMFlvUuceEyPpotzlq.png',
  'https://gw.alipayobjects.com/zos/rmsportal/iZBVOIhGJiAnhplqjvZW.png',
  'https://gw.alipayobjects.com/zos/rmsportal/iXjVmWVHbCJAyqvDxdtx.png',
  'https://gw.alipayobjects.com/zos/rmsportal/gLaIAoVWTtLbBWZNYEMg.png',
];
const descriptions = [
  'Plus Matikan tehtävät',
  'Suomen Kaupungit',
  'Englannin kielen soitin sanasto',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
];
const authors = [
  'Eero',
  'Eugen',
  'Veera',
  'Aleksi',
  'Eugen',
  'Eero',
  'Veera',
  'Jaakko',
  'Eugen',
  'Eero',
];

function fakeList(count: number): ExerciseDataType[] {
  const list = [];
  for (let i = 0; i < count; i += 1) {
    list.push({
      id: `exercise-list-${Math.random().toString(36).slice(2, 6)}${i}`,
      author: {
        id: `author-id-${Math.random().toString(36).slice(2, 6)}${i}`,
        username: authors[i % authors.length],
        avatar: avatars[i % avatars.length],
      },
      title: titles[i % titles.length],
      subject: 'Matikka',
      subjectArea: 'Kertolaskut',
      href: 'https://gw.alipayobjects.com/zos/rmsportal/ZiESqWwCXBRQoaPONSJe.png',
      updatedAt: new Date(new Date().getTime() - 1000 * 60 * 60 * 2 * i).getTime(),
      createdAt: new Date(new Date().getTime() - 1000 * 60 * 60 * 2 * i).getTime(),
      description: descriptions[i % descriptions.length],
      likes: Math.ceil(Math.random() * 100) + 100,
      comments: Math.ceil(Math.random() * 100) + 100,
      favorited: false,
      questions: [],
      tags: ['Tag1', 'Tag2'],
    });
  }

  return list;
}

function queryExercises(req: Request, res: Response) {
  const params = req.query;

  const result =  {exercises: fakeList(5)};
  
  return res.json(result);
}

export default {
  'GET  /api/exercises': queryExercises,
};
