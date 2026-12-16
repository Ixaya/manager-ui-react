import { useState } from 'react';
import { MgrBadge, MgrButton, MgrSpinner, MgrState } from '@ixaya/manager-ui-react';
import { Demo } from '../demo';

export function FeedbackPage() {
  const [variant, setVariant] = useState<'empty' | 'loading' | 'error' | 'forbidden'>('empty');
  const [retries, setRetries] = useState(0);

  return (
    <>
      <Demo id="spinner" title="Spinner" component="MgrSpinner" detail="The ring is decoration; the sentence is the information.">
        <div className="row">
          <MgrSpinner size="sm" label="Loading customers" />
          <MgrSpinner size="md" label="Loading customers" />
          <MgrSpinner size="lg" label="Loading customers" />
        </div>
        <div className="row">
          <MgrButton loading>Saving</MgrButton>
        </div>
      </Demo>

      <Demo id="badge" title="Badge" component="MgrBadge" detail="The tone is carried twice — colour and dot — so it survives greyscale.">
        <div className="row">
          <MgrBadge tone="neutral">Draft</MgrBadge>
          <MgrBadge tone="success" dot>
            Paid
          </MgrBadge>
          <MgrBadge tone="warning" dot>
            Pending
          </MgrBadge>
          <MgrBadge tone="danger" dot>
            Overdue
          </MgrBadge>
          <MgrBadge tone="info" dot>
            In review
          </MgrBadge>
        </div>
      </Demo>

      <Demo id="state" title="The four states" component="MgrState" detail="Empty, loading, error and forbidden are the component's job, not each screen's. The error state renders the framework's REST envelope; a suppressed 5xx still reads as a sentence." wide>
        <div className="row">
          {(['empty', 'loading', 'error', 'forbidden'] as const).map((entry) => (
            <MgrButton key={entry} size="sm" variant={variant === entry ? 'primary' : 'secondary'} onClick={() => setVariant(entry)}>
              {entry}
            </MgrButton>
          ))}
        </div>
        <MgrState
          variant={variant}
          permission={variant === 'forbidden' ? 'users.view' : ''}
          error={
            variant === 'error'
              ? { status: 1, message: 'The list did not load.', httpStatus: 500, error: { class: 'PDOException' } }
              : null
          }
          onAction={() => setRetries((value) => value + 1)}
        />
        <p className="demo__detail">Recovery pressed {retries} time(s).</p>
      </Demo>
    </>
  );
}
