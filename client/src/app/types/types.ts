export type ThemeType = 'dark' | 'light';

export type JwtToken = {
  idToken: string;
};

export type Authority = 'ADMIN' | 'USER';

export type LoginResponse = {
  jwtToken: JwtToken;
  authority: Authority;
};

export type Pageable = {
  size: number;
  page: number;
};

export type PageResponse<T> = {
  items: T[];
  totalElements: number;
  totalPages: number;
};

export enum ContentType {
  SMS = 'SMS',
  EMAIL = 'EMAIL',
  PLAIN_TEXT = 'PLAIN_TEXT',
  IMAGE = 'IMAGE',
}

export type DetectionResponse = {
  id: number;
  type: string;
  certainty: number;
  fraud: boolean;
  fraudToUser: boolean;
};

export type DetectionResponseDetail = {
  id: number;
  type: string;
  content: string;
  certainty: number;
  fraud: boolean;
  fraudToUser: boolean;
};
