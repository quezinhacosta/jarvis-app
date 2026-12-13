import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, delay, of, timeout } from 'rxjs';
import { JARVIS_API_CONFIG } from '../config/api.config';
import {
  AiFeedback,
  EvaluateAnswerRequest,
  GenerateStudyRequest,
  StudySession,
} from '../models/study.models';
import { buildSimulatedFeedback, buildSimulatedSession } from './study-mock-generator';

@Injectable({ providedIn: 'root' })
export class StudyApiService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(JARVIS_API_CONFIG);

  generateStudySession(request: GenerateStudyRequest): Observable<StudySession> {
    if (request.pdfFile) {
      const formData = new FormData();
      formData.append('file', request.pdfFile, request.pdfFile.name);
      formData.append('topic_hint', request.topicText);
      formData.append('difficulty', request.difficulty);
      formData.append('format', request.format);
      formData.append('question_count', String(request.questionCount));

      return this.http
        .post<StudySession>(`${this.config.baseUrl}${this.config.endpoints.uploadPdfAndGenerate}`, formData)
        .pipe(
          timeout(this.config.requestTimeoutMs),
          catchError(() => of(buildSimulatedSession(request)).pipe(delay(950))),
        );
    }

    return this.http
      .post<StudySession>(`${this.config.baseUrl}${this.config.endpoints.generateFromTopic}`, {
        topic: request.topicText,
        difficulty: request.difficulty,
        format: request.format,
        question_count: request.questionCount,
      })
      .pipe(
        timeout(this.config.requestTimeoutMs),
        catchError(() => of(buildSimulatedSession(request)).pipe(delay(850))),
      );
  }

  evaluateAnswer(request: EvaluateAnswerRequest): Observable<AiFeedback> {
    return this.http
      .post<AiFeedback>(`${this.config.baseUrl}${this.config.endpoints.evaluateAnswer}`, {
        session_id: request.sessionId,
        question_id: request.question.id,
        question_type: request.question.type,
        selected_option_id: request.selectedOptionId ?? null,
        essay_answer: request.essayAnswer ?? null,
      })
      .pipe(
        timeout(this.config.requestTimeoutMs),
        catchError(() => of(buildSimulatedFeedback(request)).pipe(delay(550))),
      );
  }
}
