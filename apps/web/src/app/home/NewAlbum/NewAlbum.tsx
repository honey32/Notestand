import { GDrive, useAccount } from '#app/_back';
import { useLocale } from '#app/_i18n';
import * as React from 'react';
import { useActionState } from 'react';
import { useNavigate } from 'react-router';
import styles from './NewAlbum.module.scss';

type CreateAlbumState = {
  submitted: FormData | null;
  invalid: boolean;
};

const initialCreateAlbumState: CreateAlbumState = {
  submitted: null,
  invalid: false,
};

export const NewAlbum: React.FC = () => {
  const [i18n] = useLocale();
  const { name } = useAccount();
  const navigate = useNavigate();

  const [state, createAlbumAction, isPending] = useActionState(
    async (
      _prev: CreateAlbumState,
      formData: FormData
    ): Promise<CreateAlbumState> => {
      const raw = formData.get('gdrive_id');
      const partURL = typeof raw === 'string' ? raw : '';
      try {
        const id = await confirmedId(decodeURIComponent(partURL));
        navigate(`/view?album=${id}`);
        return { submitted: null, invalid: false };
      } catch {
        return { submitted: formData, invalid: true };
      }
    },
    initialCreateAlbumState
  );

  const submittedId = state.submitted?.get('gdrive_id');
  const defaultGdriveId = typeof submittedId === 'string' ? submittedId : '';

  return (
    <div className={styles.root} hidden={!name}>
      <details>
        <summary>{i18n.newAlbumFromURL.buttonLabel}</summary>
        <form action={createAlbumAction}>
          <div>{i18n.newAlbumFromURL.description}</div>
          <input
            type="text"
            className={styles.input}
            name="gdrive_id"
            defaultValue={defaultGdriveId}
            placeholder={i18n.newAlbumFromURL.placeholder}
            aria-invalid={state.invalid || undefined}
          />
          {state.invalid ? (
            <div className={styles.error} role="alert">
              {i18n.newAlbumFromURL.invalidFormat}
            </div>
          ) : null}
          <button className={styles.button} type="submit" disabled={isPending}>
            {i18n.newAlbumFromURL.buttonLabel}
          </button>
        </form>
      </details>
    </div>
  );
};

async function confirmedId(partURL: string) {
  if (!partURL) throw new Error('error');
  const result = /.*(?:[=/])(.+)$/.exec(partURL);
  const id = result ? result[1] : partURL;
  await GDrive.getFileItself(id);
  return id;
}
