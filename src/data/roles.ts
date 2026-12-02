import type { Role } from './types'

export const ROLES: Role[] = [
  {
    id: 'lead',
    title: 'Тимлид / арт-директор',
    subtitle: 'Мне с ним работать каждый день',
    question: 'Можно ли отдать задачу и не переделывать?',
    weights: { quality: 1.35, delivery: 1.2, ai: 1.1 },
  },
  {
    id: 'founder',
    title: 'Основатель / CEO',
    subtitle: 'Мне важно, что изменится в бизнесе',
    question: 'Что он принесёт студии кроме кода?',
    weights: { business: 1.35, fit: 1.25, delivery: 1.1 },
  },
  {
    id: 'hr',
    title: 'HR / рекрутер',
    subtitle: 'Мне важно, впишется ли он в команду',
    question: 'Как он думает, общается и учится?',
    weights: { fit: 1.3, delivery: 1.15, ai: 1.1 },
  },
]
