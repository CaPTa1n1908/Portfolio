import type { ReactNode } from 'react';
import type { Project, ProjectId } from '../data/projects';
import { Picture } from './ui';

const stock = [92, 118, 80, 134, 106, 34, 122, 96];

const art: Partial<Record<ProjectId, ReactNode>> = {
  // Presentation analytics feeding a score dial
  orator: (
    <>
      <rect className="c-panel" x="70" y="90" width="430" height="320" rx="20" />
      <path className="c-line" d="M104 200h330M104 255h330M104 310h330" />
      <path className="c-path" d="M104 300c36 0 42-62 82-62s44 40 84 40 44-94 84-94 36 28 66 22" />
      <circle className="c-accent" cx="354" cy="184" r="12" />
      <rect className="c-soft" x="104" y="124" width="150" height="14" rx="7" />
      <rect className="c-soft" x="104" y="362" width="260" height="10" rx="5" />
      <rect className="c-main" x="104" y="362" width="150" height="10" rx="5" />
      <rect className="c-deep" x="450" y="170" width="280" height="250" rx="20" />
      <path className="c-track" d="M510 330a80 80 0 1 1 160 0" />
      <path className="c-arc" d="M510 330a80 80 0 0 1 126-65.5" />
      <circle className="c-accent" cx="636" cy="264.5" r="11" />
      <rect className="c-onDeep" x="540" y="362" width="100" height="10" rx="5" />
    </>
  ),
  // Stock levels against a threshold, with one anomaly
  evcare: (
    <>
      <rect className="c-panel" x="90" y="80" width="620" height="340" rx="20" />
      <path className="c-line" d="M270 80v340M270 160h440" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle className={i === 1 ? 'c-main' : 'c-soft'} cx="126" cy={186 + i * 56} r="13" />
          <rect className={i === 1 ? 'c-main' : 'c-soft'} x="152" y={180 + i * 56} width={[78, 88, 62, 80][i]} height="12" rx="6" />
        </g>
      ))}
      <rect className="c-main" x="114" y="110" width="84" height="16" rx="8" />
      <rect className="c-soft" x="304" y="112" width="140" height="14" rx="7" />
      {stock.map((h, i) => <rect key={i} className={i === 5 ? 'c-accent' : 'c-main'} x={304 + i * 47} y={384 - h} width="28" height={h} rx="7" />)}
      <path className="c-dash" d="M300 318h376" />
      <circle className="c-ring" cx="553" cy="350" r="40" />
    </>
  ),
  // A branching learning path
  quizlingo: (
    <>
      <path className="c-path" d="M110 380C230 380 200 250 320 250S420 120 540 120s90 90 160 90" />
      <path className="c-dash" d="M320 250c100 0 100 120 200 120h150" />
      {[[110, 380], [320, 250], [540, 120]].map(([x, y]) => (
        <g key={x}>
          <circle className="c-main" cx={x} cy={y} r="38" />
          <path className="c-tick" d={`M${x - 14} ${y + 1}l10 10 19-21`} />
        </g>
      ))}
      <circle className="c-deep" cx="700" cy="210" r="46" />
      <path className="c-accent" d="M689 190l32 20-32 20z" />
      <circle className="c-panel" cx="520" cy="370" r="28" />
      <circle className="c-panel" cx="670" cy="370" r="28" />
    </>
  ),
  // A claim moving through three states
  claim: (
    <>
      <rect className="c-soft" x="130" y="112" width="250" height="300" rx="18" transform="rotate(-7 255 262)" />
      <rect className="c-panel" x="140" y="90" width="250" height="320" rx="18" />
      <rect className="c-main" x="172" y="126" width="110" height="16" rx="8" />
      {[176, 206, 236].map((y, i) => <rect key={y} className="c-soft" x="172" y={y} width={[184, 160, 176][i]} height="11" rx="5.5" />)}
      <path className="c-line" d="M172 286h186" />
      <rect className="c-main" x="172" y="318" width="74" height="24" rx="12" />
      <path className="c-path" d="M500 140v220" />
      {[140, 250].map((y) => (
        <g key={y}>
          <circle className="c-main" cx="500" cy={y} r="26" />
          <path className="c-tick" d={`M490 ${y}l7 8 14-16`} />
        </g>
      ))}
      <circle className="c-accent" cx="500" cy="360" r="26" />
      {['Submitted', 'In review', 'Approved'].map((label, i) => <text key={label} x="546" y={148 + i * 110}>{label}</text>)}
    </>
  ),
};

/** On a card the title sits right below, so only the details give the picture an alt text. */
export function ProjectCover({ project: { id, screenshot }, alt = '' }: { project: Project; alt?: string }) {
  if (screenshot) return <Picture {...screenshot} alt={alt} />;
  return (
    <svg className={`cover-art cover-${id}`} viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {art[id]}
    </svg>
  );
}
