interface exam {
  status: boolean;
  code: number;
  payload: Payload;
}

interface Payload {
  diploma: Diploma;
}

interface Diploma {
  id: string;
  title: string;
  description: string;
  image: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  exams: any[];
}
