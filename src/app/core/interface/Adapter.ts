import {
  questionAdapter,
  questionResponse,
} from '../../feature/exam/interface/question';

export interface Adapter {
  questionAdapter(data: questionResponse): questionAdapter[];
}
