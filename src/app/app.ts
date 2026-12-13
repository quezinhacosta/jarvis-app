import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { StudySessionStore } from './core/state/study-session.store';
import { QuizEnvironmentComponent } from './features/quiz/quiz-environment.component';
import { SessionSummaryComponent } from './features/summary/session-summary.component';
import { WorkspaceViewComponent } from './features/workspace/workspace-view.component';
import { AppHeaderComponent } from './shared/components/app-header/app-header.component';
import { GrainOverlayComponent } from './shared/components/grain-overlay/grain-overlay.component';
import { StarburstIconComponent } from './shared/components/starburst-icon/starburst-icon.component';

@Component({
  selector: 'jarvis-root',
  standalone: true,
  imports: [
    AppHeaderComponent,
    GrainOverlayComponent,
    StarburstIconComponent,
    WorkspaceViewComponent,
    QuizEnvironmentComponent,
    SessionSummaryComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly store = inject(StudySessionStore);
}
