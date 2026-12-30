import { profile } from '../data/profile';
import { useLang } from '../i18n';
import { Modal } from './Modal';
import { Button, Picture } from './ui';

export function CvModal({ onClose }: { onClose: () => void }) {
  const t = useLang().copy.cv;
  return (
    <Modal labelledBy="cv-modal-title" onClose={onClose}>
      <div className="cv-reader">
        <div className="cv-reader-head">
          <h2 id="cv-modal-title">{t.title}</h2>
          <Button href={profile.cv} download>{t.download}</Button>
        </div>
        {profile.cvPages.map((src, i) => <Picture key={src} src={src} alt={t.page(i + 1)} width={1192} height={1684} />)}
      </div>
    </Modal>
  );
}
