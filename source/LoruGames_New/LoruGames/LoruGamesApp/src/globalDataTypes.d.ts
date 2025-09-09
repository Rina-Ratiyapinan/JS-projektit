export interface Author {
  id: string;
  username: string;
  avatar: string;
}

export interface QuestionDataType {
  id: number;
  question: string;
  answer: string;
  wrongAnswer1: string;
  wrongAnswer2: string;
  wrongAnswer3: string;
}

export interface ExerciseDataType {
  slug: string;
  href: string;
  title: string;
  subject: string;
  subjectArea: string;
  likes: number;
  clones: number;
  favorited: boolean;
  comments: number;
  description: string;
  updatedAt: Date | undefined;
  createdAt: Date | undefined;
  author: Author;
  questions: QuestionDataType[] | undefined;
  tags?: string[];
  key: string;
  isEditable: boolean;
  lang: string;
}

export interface GroupData {
  id: string;
  name: string;
  code: string;
  description: string;
  actives: [string];
  users: [string];
  validLicense: boolean;
}

export interface UserView {
  location?: any;
  groupId?: string;
  userId: string | undefined;
  userEmail?: string;
  exerciseId?: string;
  exerciseTitle?: string;
  shownExercisesType: 'actives' | 'favorites';
  modalVisible?: boolean;
  setModalVisible?: Dispatch<SetStateAction<boolean>>;
}

// from api endpoint GET api/groups
export interface UsersGroups {
  id: string;
  code: string;
  creatorId: string;
  description: string;
  name: string;
  usersCount: number;
  activesCount: number;
}

export interface GamesDataType {
  name: string;
  sort: number,
  url: string;
  premium: boolean;
  onProduction: boolean;
  description: string;
  id: string;
}
