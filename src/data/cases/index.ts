import type { DetectiveCase } from '../types';
import { case01 } from './case-01-schwimmbad';
import { case02 } from './case-02-tanzschuh';
import { case03 } from './case-03-buchhandlung';
import { case04 } from './case-04-gruene-melodie';
import { case05 } from './case-05-tiergarten-code';

/** Every case on the board, in display order. Register new cases here. */
export const cases: readonly DetectiveCase[] = [case01, case02, case03, case04, case05];
