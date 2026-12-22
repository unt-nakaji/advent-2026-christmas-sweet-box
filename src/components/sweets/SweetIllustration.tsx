import type { ReactNode } from 'react'
import type { IllustrationId } from '@/data/illustrations'

const drawings: Record<IllustrationId, ReactNode> = {
  chocolate: (
    <>
      <path d="M26 16h48v68H26z" fill="#6b3f26" />
      <path d="M42 16v34M58 16v34M26 33h48" />
      <path d="M22 50l9 5 10-5 9 5 10-5 9 5 9-5v36H22z" fill="#8c2f3b" />
      <rect x="29" y="60" width="42" height="19" rx="9" fill="#fff3dc" />
      <path d="M40 69.500h20" />
    </>
  ),
  cookie: (
    <>
      <circle cx="50" cy="50" r="33" fill="#d6a566" />
      <circle cx="50" cy="50" r="28" strokeDasharray="2 5" />
      <g fill="#5b3420">
        <circle cx="39" cy="37" r="5" />
        <circle cx="60" cy="34" r="4" />
        <circle cx="71" cy="43" r="4" />
        <circle cx="33" cy="67" r="4" />
        <circle cx="57" cy="73" r="5" />
        <circle cx="50" cy="54" r="5" />
      </g>
    </>
  ),
  candy: (
    <>
      <path d="M32 50L10 34c3 7 3 10 0 16 3 6 3 9 0 16z" fill="#f0d9b5" />
      <path d="M68 50l22-16c-3 7-3 10 0 16-3 6-3 9 0 16z" fill="#f0d9b5" />
      <circle cx="50" cy="50" r="22" fill="#f6e8d0" />
      <path
        d="M37 32c6 6 18 7 26 0a22 22 0 0 0-26 0zM37 68c6-6 18-7 26 0a22 22 0 0 1-26 0z"
        fill="#a23a46"
      />
      <path d="M29 45c13 7 29 7 42 0M29 55c13-7 29-7 42 0" />
    </>
  ),
  gummy: (
    <>
      <circle cx="36" cy="23" r="8" fill="#5f8a5a" />
      <circle cx="64" cy="23" r="8" fill="#5f8a5a" />
      <ellipse cx="34" cy="80" rx="12" ry="9" fill="#5f8a5a" />
      <ellipse cx="66" cy="80" rx="12" ry="9" fill="#5f8a5a" />
      <ellipse cx="50" cy="65" rx="22" ry="22" fill="#77a26f" />
      <circle cx="50" cy="35" r="19" fill="#77a26f" />
      <ellipse cx="32" cy="58" rx="7" ry="10" fill="#5f8a5a" />
      <ellipse cx="68" cy="58" rx="7" ry="10" fill="#5f8a5a" />
      <path d="M43 32v2M57 32v2M46 42q4 4 8 0" />
    </>
  ),
  macaron: (
    <>
      <rect x="24" y="46" width="52" height="10" rx="3" fill="#f6e8d0" />
      <path d="M18 38c0-26 64-26 64 0z" fill="#d99a9f" />
      <path d="M18 64c0 26 64 26 64 0z" fill="#d99a9f" />
      <rect x="16" y="38" width="68" height="9" rx="4.5" fill="#c47c84" />
      <rect x="16" y="55" width="68" height="9" rx="4.5" fill="#c47c84" />
      <path d="M22 42.5h56M22 59.500h56" strokeDasharray="1 5" />
      <path d="M32 29q7-6 16-7" stroke="#f6f0dc" />
    </>
  ),
  gingerbread: (
    <>
      <path
        d="M50 10a15 15 0 0 1 11 25c8 3 14 3 20 1a7 7 0 0 1 3 14c-7 3-13 4-19 4 1 10 6 19 11 25a8 8 0 0 1-13 9c-6-5-10-12-13-18-3 6-7 13-13 18a8 8 0 0 1-13-9c5-6 10-15 11-25-6 0-12-1-19-4a7 7 0 0 1 3-14c6 2 12 2 20-1a15 15 0 0 1 11-25z"
        fill="#b5763f"
      />
      <path d="M44 22v2M56 22v2M44 30q6 5 12 0" />
      <path d="M22 41l4 7M78 41l-4 7M31 76l9 6M69 76l-9 6" stroke="#f6e8d0" />
      <g fill="#8c2f3b">
        <circle cx="50" cy="45" r="3" />
        <circle cx="50" cy="56" r="3" />
      </g>
    </>
  ),
  madeleine: (
    <>
      <path
        d="M41 84c-24-14-32-38-20-53 5-7 12-6 15-10 5-7 23-7 28 0 3 4 10 3 15 10 12 15 4 39-20 53z"
        fill="#dba95f"
      />
      <path d="M46 82C36 62 30 44 30 30M50 82V20M54 82c10-20 16-38 16-52M43 82C28 68 22 54 20 42M57 82c15-14 21-28 23-40" />
    </>
  ),
  rollcake: (
    <>
      <path d="M36 28h40c18 0 18 46 0 46H36z" fill="#6b3f26" />
      <path d="M52 36h26M56 66h22" stroke="#b98a5e" />
      <circle cx="36" cy="51" r="23" fill="#e5bd84" />
      <path d="M36 51c0-7 10-6 10 1 0 12-20 12-20-1 0-18 27-17 27 1" />
      <path
        d="M62 28c-9-2-12-9-8-14 7 1 10 7 8 14zm0 0c9-2 12-9 8-14-7 1-10 7-8 14z"
        fill="#3f6b4c"
      />
      <circle cx="62" cy="28" r="4" fill="#8c2f3b" />
    </>
  ),
  chocolatebox: (
    <>
      <rect x="14" y="24" width="72" height="54" rx="5" fill="#1f3d2f" />
      <rect x="20" y="30" width="60" height="42" rx="3" fill="#f3e6c8" />
      <g fill="#6b3f26">
        <circle cx="31" cy="41" r="7" />
        <rect x="62" y="34" width="14" height="14" rx="2" />
        <rect x="24" y="54" width="14" height="14" rx="2" />
        <circle cx="69" cy="61" r="7" />
      </g>
      <path d="M50 47c-12-7-7-15 0-9 7-6 12 2 0 9z" fill="#8c2f3b" />
      <circle cx="50" cy="61" r="7" fill="#d6a566" />
      <path d="M27 40l8 3M65 41h8M27 61h8M65 60l8 3M46 59l8 4" stroke="#e0c78f" />
    </>
  ),
  financier: (
    <>
      <path d="M22 32h48l12 12v26H34L22 58z" fill="#b5763f" />
      <path d="M22 32h48l12 12H34z" fill="#e5bd84" />
      <path d="M34 44v26" />
      <path d="M36 36h30l5 4H41z" fill="#d6a566" />
    </>
  ),
  poundcake: (
    <>
      <path d="M36 32c4-12 46-12 50 0v38H36z" fill="#b5763f" />
      <path d="M14 38c-3-16 43-16 40 0v36H14z" fill="#e5bd84" />
      <path d="M14 38c-3-16 43-16 40 0" stroke="#6b3f26" strokeWidth="5" />
      <g fill="#a23a46">
        <circle cx="26" cy="48" r="3" />
        <circle cx="41" cy="55" r="3" />
        <circle cx="27" cy="64" r="3" />
      </g>
      <path d="M62 26q8-3 16 1" stroke="#f3e6c8" />
    </>
  ),
  eclair: (
    <>
      <rect x="10" y="40" width="80" height="28" rx="14" fill="#d6a566" />
      <path
        d="M14 50c0-20 72-20 72 0 0 6-8 7-10 2-3 8-12 8-15 1-4 7-13 7-16 0-4 7-13 6-15-1-4 6-16 5-16-2z"
        fill="#6b3f26"
      />
      <path d="M28 42q18-5 36-1" stroke="#e0c78f" />
    </>
  ),
  tart: (
    <>
      <path d="M16 50h68l-9 26H25z" fill="#d6a566" />
      <path d="M32 53l4 20M50 53v20M68 53l-4 20" />
      <ellipse cx="50" cy="48" rx="36" ry="13" fill="#6b3f26" />
      <g fill="#a23a46">
        <circle cx="38" cy="42" r="7" />
        <circle cx="62" cy="42" r="7" />
        <circle cx="50" cy="38" r="8" />
      </g>
      <path d="M50 30c0-8 6-12 12-12 1 7-4 12-12 12z" fill="#3f6b4c" />
    </>
  ),
  jam: (
    <>
      <path
        d="M28 34h44c8 4 8 10 8 16v26c0 6-3 8-8 8H28c-5 0-8-2-8-8V50c0-6 0-12 8-16z"
        fill="#a23a46"
      />
      <rect x="25" y="18" width="50" height="16" rx="4" fill="#e0c78f" />
      <path d="M34 22v8M45 22v8M55 22v8M66 22v8" />
      <rect x="30" y="48" width="40" height="24" rx="4" fill="#f3e6c8" />
      <path d="M50 67c-13-8-7-16 0-10 7-6 13 2 0 10z" fill="#8c2f3b" />
    </>
  ),
  heart: (
    <>
      <path d="M50 84C2 54 20 10 50 32c30-22 48 22 0 52z" fill="#6b3f26" />
      <path d="M27 42c0-8 6-12 12-11" stroke="#b98a5e" />
      <g fill="#d6a566">
        <circle cx="42" cy="52" r="4" />
        <circle cx="61" cy="44" r="4" />
        <circle cx="54" cy="65" r="4" />
      </g>
    </>
  ),
  lips: (
    <>
      <path
        d="M8 50c14-10 24-25 34-24 4 0 6 3 8 5 2-2 4-5 8-5 10-1 20 14 34 24-14 18-26 27-42 27S22 68 8 50z"
        fill="#a23a46"
      />
      <path d="M8 50c16 2 28-3 42 0 14-3 26 2 42 0-14 7-28 8-42 8S22 57 8 50z" fill="#8c2f3b" />
      <path d="M32 65q8 5 18 5" stroke="#f6e8d0" />
    </>
  ),
  marron: (
    <>
      <path
        d="M50 14c8 12 33 18 33 42 0 16-14 22-33 22S17 72 17 56c0-24 25-30 33-42z"
        fill="#6b3f26"
      />
      <path d="M18 60c10-8 54-8 64 0-2 13-16 18-32 18S20 73 18 60z" fill="#b5763f" />
      <path d="M30 44c3-8 8-11 13-14" stroke="#e0c78f" />
      <path d="M14 72l8 14 9-6 9 7 10-6 10 6 9-7 9 6 8-14c-18 9-54 9-72 0z" fill="#e0c78f" />
    </>
  ),
  pudding: (
    <>
      <path d="M18 66c0-44 64-44 64 0 0 8-8 12-32 12s-32-4-32-12z" fill="#6b3f26" />
      <path
        d="M24 48c8-24 44-24 52 0 1 8-6 9-9 3-3 10-12 10-14 1-4 11-13 9-14 0-4 7-14 7-15-4z"
        fill="#f3e6c8"
      />
      <path
        d="M50 30c-9-2-13-9-9-15 8 1 11 8 9 15zm0 0c9-2 13-9 9-15-8 1-11 8-9 15z"
        fill="#3f6b4c"
      />
      <circle cx="50" cy="30" r="4" fill="#a23a46" />
      <path d="M12 80h76" />
      <path d="M34 66h.1M50 70h.1M66 65h.1" strokeWidth="5" />
    </>
  ),
  crepe: (
    <>
      <path d="M16 62l48-40c6-3 14 6 10 12L28 76c-7 4-16-7-12-14z" fill="#6b3f26" />
      <path d="M30 80l46-42c6-3 14 6 10 12L42 92c-7 4-16-6-12-12z" fill="#d6a566" />
      <ellipse cx="22" cy="69" rx="6" ry="9" transform="rotate(-42 22 69)" fill="#e5bd84" />
      <ellipse cx="36" cy="86" rx="6" ry="8" transform="rotate(-42 36 86)" fill="#e5bd84" />
      <path d="M34 57l8 8M48 45l8 8M50 71l7 7M64 58l7 7" stroke="#e0c78f" />
    </>
  ),
  tin: (
    <>
      <path d="M20 34v42c0 12 60 12 60 0V34z" fill="#3f6b4c" />
      <ellipse cx="50" cy="34" rx="32" ry="11" fill="#e0c78f" />
      <ellipse cx="50" cy="31" rx="22" ry="6" fill="#3f6b4c" />
      <path d="M20 46c0 12 60 12 60 0M20 72c0 12 60 12 60 0" stroke="#e0c78f" />
      <circle cx="50" cy="67" r="9" fill="#d6a566" />
      <path d="M47 66h.1M53 65h.1M50 70h.1" strokeWidth="3" />
    </>
  ),
  sacristain: (
    <>
      <g fill="#d6a566">
        <path d="M30 12h10v40H30z" />
        <path d="M45 6h10v46H45z" />
        <path d="M60 14h10v38H60z" />
      </g>
      <path d="M30 22l10-6M30 32l10-6M30 42l10-6M45 18l10-6M45 28l10-6M45 38l10-6M60 24l10-6M60 34l10-6M60 44l10-6" />
      <path d="M22 44h56v46H22z" fill="#8c2f3b" />
      <path d="M27 49h46v36H27z" stroke="#e0c78f" />
      <g fill="#f3e6c8">
        <circle cx="50" cy="59" r="6" />
        <circle cx="58" cy="65" r="6" />
        <circle cx="55" cy="74" r="6" />
        <circle cx="45" cy="74" r="6" />
        <circle cx="42" cy="65" r="6" />
      </g>
      <circle cx="50" cy="67" r="4" fill="#d6a566" />
    </>
  ),
  cigar: (
    <>
      <g transform="rotate(-32 50 50)">
        <path d="M12 26h68c14 0 14 20 0 20H12c-6 0-6-20 0-20z" fill="#6b3f26" />
        <path d="M54 26h12v20H54z" fill="#a23a46" />
        <path d="M54 30h12M54 42h12" stroke="#e0c78f" />
        <path d="M18 32q14-3 28 0" stroke="#b98a5e" />
        <path d="M12 54h68c14 0 14 20 0 20H12c-6 0-6-20 0-20z" fill="#6b3f26" />
        <path d="M54 54h12v20H54z" fill="#a23a46" />
        <path d="M54 58h12M54 70h12" stroke="#e0c78f" />
        <path d="M18 60q14-3 28 0" stroke="#b98a5e" />
      </g>
    </>
  ),
  brownie: (
    <>
      <path d="M14 44l38-16 36 14-38 18z" fill="#8a583f" />
      <path d="M14 44v22l36 18V60zM50 60v24l38-18V42z" fill="#6b3f26" />
      <g fill="#d6a566">
        <ellipse cx="38" cy="44" rx="5" ry="3" />
        <ellipse cx="54" cy="37" rx="5" ry="3" />
        <ellipse cx="63" cy="46" rx="5" ry="3" />
        <ellipse cx="49" cy="52" rx="4" ry="2.500" />
      </g>
      <path d="M22 58l5 3M36 67l5 3M62 68l5-2M75 58l5-2" stroke="#b98a5e" />
    </>
  ),
  baumkuchen: (
    <>
      <path d="M14 42v22c0 26 72 26 72 0V42z" fill="#b5763f" />
      <ellipse cx="50" cy="42" rx="36" ry="20" fill="#e5bd84" />
      <g stroke="#b5763f">
        <ellipse cx="50" cy="42" rx="30" ry="16" />
        <ellipse cx="50" cy="42" rx="24" ry="12.500" />
        <ellipse cx="50" cy="42" rx="18" ry="9" />
      </g>
      <ellipse cx="50" cy="42" rx="11" ry="5.500" fill="#3a2a1e" />
    </>
  ),
  churro: (
    <g transform="rotate(35 50 50)">
      <path d="M50 14c18 0 20 14 20 36S68 86 50 86 30 72 30 50s2-36 20-36z" strokeWidth="21" />
      <path
        d="M50 14c18 0 20 14 20 36S68 86 50 86 30 72 30 50s2-36 20-36z"
        stroke="#c98a45"
        strokeWidth="17"
      />
      <path
        d="M50 11c21 0 23 16 23 39S71 89 50 89 27 73 27 50s2-39 23-39zM50 18c14 0 16 11 16 32s-2 32-16 32-16-11-16-32 2-32 16-32z"
        stroke="#6b3f26"
        strokeWidth="1.5"
      />
      <path d="M31 32c2-9 8-15 16-16M69 66c-1 9-7 16-14 17" stroke="#f3e6c8" />
    </g>
  ),
  montblanc: (
    <>
      <path d="M18 76h64l-6 12H24z" fill="#e5bd84" />
      <path d="M20 76c-4-22 12-34 30-34s34 12 30 34z" fill="#b5763f" />
      <path
        d="M23 66c14-12 38-14 53-5M27 55c13-9 31-11 44-4M30 74c12-9 32-10 46-4"
        stroke="#6b3f26"
      />
      <path
        d="M32 44c-8-8 0-17 7-15-2-9 8-11 11-19 5 8 14 10 11 19 8-2 15 7 7 15-8 7-28 7-36 0z"
        fill="#fffaf0"
      />
      <path d="M41 31c5 3 13 3 18 0" stroke="#cdb582" />
    </>
  ),
  chantilly: (
    <>
      <ellipse cx="50" cy="82" rx="38" ry="7" fill="#e0c78f" />
      <path
        d="M20 78c-6-12 2-20 9-21-3-10 5-17 11-17 0-10 6-15 10-24 4 9 10 14 10 24 6 0 14 7 11 17 7 1 15 9 9 21-10 7-50 7-60 0z"
        fill="#fffaf0"
      />
      <path
        d="M40 40c6 5 14 5 20 0M29 57c12 8 30 8 42 0M41 48l-3 8M54 47l3 9M34 65l-4 9M50 66v10M66 65l4 9"
        stroke="#cdb582"
      />
    </>
  ),
  eggtart: (
    <>
      <path d="M12 46l12 34c8 8 44 8 52 0l12-34z" fill="#d6a566" />
      <path d="M26 60l6 22M39 64l3 21M61 64l-3 21M74 60l-6 22" stroke="#b5763f" />
      <ellipse cx="50" cy="44" rx="39" ry="19" fill="#e5bd84" />
      <ellipse cx="50" cy="43" rx="31" ry="13" fill="#f2c14e" />
      <g fill="#8a4f24" stroke="none">
        <ellipse cx="38" cy="40" rx="8" ry="3.500" />
        <ellipse cx="60" cy="46" rx="10" ry="4" />
        <ellipse cx="58" cy="36" rx="5" ry="2" />
        <ellipse cx="40" cy="49" rx="5" ry="2" />
      </g>
    </>
  ),
  paletdor: (
    <>
      <path d="M14 46v14c0 26 72 26 72 0V46z" fill="#4a2a1b" />
      <ellipse cx="50" cy="46" rx="36" ry="21" fill="#6b3f26" />
      <path d="M22 42c5-9 16-13 28-13" stroke="#b98a5e" />
      <path
        d="M44 40l8-5 6 5 9-1-3 7 5 5-10 1-5 6-6-5-10 1 4-6-6-5z"
        fill="#e0c78f"
        stroke="#b08d4a"
        strokeWidth="1.5"
      />
      <g fill="#e0c78f" stroke="none">
        <path d="M31 47l4-2 1 4-4 1zM68 34l4 1-2 3-3-1zM39 58l4-1 1 3-4 1z" />
      </g>
    </>
  ),
  choux: (
    <>
      <path
        d="M12 60c-4-12 4-20 9-22 1-13 14-20 23-18 10-7 26-2 30 8 11 2 17 14 13 23 5 9 1 22-9 25-14 9-44 9-56 0-8-2-13-9-10-16z"
        fill="#d6a566"
      />
      <path
        d="M22 41c3 5 9 4 11 9M45 21c-2 7 4 9 3 15 5 3 9 0 13 4M74 29c-5 3-4 8-9 10M33 50c5-2 8 2 13-1M33 50c-3 5-9 4-12 9M61 40c3 6 1 9 5 13 6-2 9 3 14 1M46 49c2 5-2 8 1 12M66 53c-3 4-1 7-5 10"
        stroke="#8a4f24"
      />
      <path
        d="M30 67c4-6 11-1 15-4 4 4 10-2 14 2 5-3 12-1 12 4 0 8-9 6-13 9-4 4-9 0-12 1-5 2-9-1-10-4-5 0-8-4-6-8z"
        fill="#fff3c4"
      />
      <path d="M43 71h.1M53 73h.1M61 70h.1" strokeWidth="2.500" />
      <path
        d="M36 30h.1M56 28h.1M27 50h.1M54 53h.1M76 42h.1M40 42h.1"
        stroke="#fffaf0"
        strokeWidth="5"
      />
    </>
  ),
  bonbon: (
    <>
      <path d="M12 42l38 18v24L12 64z" fill="#4a2a1b" />
      <path d="M88 42L50 60v24l38-20z" fill="#5a3522" />
      <path d="M50 22l38 20-38 18-38-18z" fill="#7a4a2e" />
      <path
        d="M32 41c10-10 26-10 36 0-10 8-26 8-36 0zM32 41h36M42 41l5-6M42 41l5 5M53 41l5-5M53 41l5 4"
        stroke="#e0c78f"
      />
      <path d="M20 53v7M27 57v7" stroke="#8a5a3a" />
    </>
  ),
}

type Props = {
  id: IllustrationId
}

export function SweetIllustration({ id }: Props) {
  return (
    <svg
      className="sweet-illustration"
      viewBox="0 0 100 100"
      fill="none"
      stroke="#3a2a1e"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[id]}
    </svg>
  )
}
