/** Paper-cut portraits, drawn for a 200 x 270 arched window. */

export function BridePortrait() {
  return (
    <g>
      <path
        d="M100 52C56 52 44 92 44 132c0 50-20 84-28 138h168c-8-54-28-88-28-138 0-40-12-80-56-80z"
        className="fill-marigold-deep"
      />
      <path d="M46 270c2-46 22-60 42-65h24c20 5 40 19 42 65z" className="fill-skin" />
      <path d="M87 164h26v46q-13 12-26 0z" className="fill-skin-shade" />
      <path d="M50 270c1-30 12-42 26-46q24 26 48 0c14 4 25 16 26 46z" className="fill-peacock" />
      <path
        d="M76 224q24 26 48 0"
        className="fill-none stroke-marigold"
        strokeWidth="3"
        strokeDasharray="1 5"
        strokeLinecap="round"
      />
      <path d="M80 203q20 27 40 0" className="fill-none stroke-marigold" strokeWidth="7" />
      <path
        d="M78 209q22 30 44 0"
        className="fill-none stroke-ivory"
        strokeWidth="4"
        strokeDasharray="0 6"
        strokeLinecap="round"
      />
      <circle
        cx="100"
        cy="228"
        r="5"
        className="fill-peacock-soft stroke-marigold"
        strokeWidth="2"
      />
      <path
        d="M67 122c0 38 18 60 33 60s33-22 33-60c-1-24-15-40-33-40s-32 16-33 40z"
        className="fill-skin"
      />
      <path
        d="M100 66c-28 0-40 22-39 52l6 24c1-26 12-46 33-58 21 12 32 32 33 58l6-24c1-30-11-52-39-52z"
        className="fill-midnight-deep"
      />
      <path
        d="M100 52C64 52 50 84 50 120c0 56-6 90-20 150H16c8-54 28-88 28-138 0-40 12-80 56-80s56 40 56 80c0 50 20 84 28 138h-14c-14-60-20-94-20-150 0-36-14-68-50-68z"
        className="fill-marigold"
      />
      <path
        d="M100 60C70 60 57 88 57 121c0 56-7 92-20 149M100 60c30 0 43 28 43 61 0 56 7 92 20 149"
        className="fill-none stroke-ivory"
        strokeWidth="3.5"
        strokeDasharray="0 8"
        strokeLinecap="round"
      />
      <path d="M100 64v27" className="stroke-marigold" strokeWidth="2.5" />
      <path d="M100 88c5 5 6 9 0 14-6-5-5-9 0-14z" className="fill-marigold-light" />
      <circle cx="100" cy="111" r="2.8" className="fill-marigold-deep" />
      <g className="fill-none stroke-midnight-deep" strokeLinecap="round">
        <path d="M74 118q9-6 18-1M108 117q9-5 18 1" strokeWidth="2.2" />
        <path d="M75 129q8 7 16 0M109 129q8 7 16 0" strokeWidth="2.4" />
        <path d="M76 131l-3 3M80 133l-2 4M124 131l3 3M120 133l2 4" strokeWidth="1.6" />
      </g>
      <path
        d="M100 126l-4 18q4 4 8 0"
        className="fill-none stroke-skin-shade"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle
        cx="92"
        cy="147"
        r="6.5"
        className="fill-none stroke-marigold-light"
        strokeWidth="1.8"
      />
      <path d="M90 158q5-4 10-1 5-3 10 1-10 11-20 0z" className="fill-marigold-deep" />
      {[64, 136].map((x) => (
        <g key={x} transform={`translate(${x} 146)`}>
          <circle r="4" className="fill-marigold-light" />
          <path d="M-7 15q0-10 7-10t7 10z" className="fill-marigold" />
          <path
            d="M-5 18h0M0 19h0M5 18h0"
            className="stroke-ivory"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

export function GroomPortrait() {
  return (
    <g>
      <path d="M134 92c20 14 26 44 22 88l-22 34c6-44 4-84-8-112z" className="fill-marigold-deep" />
      <path d="M22 270c2-50 32-66 66-71h24c34 5 64 21 66 71z" className="fill-ivory" />
      <path d="M86 160h28v44q-14 10-28 0z" className="fill-skin-shade" />
      <path d="M82 194q18 14 36 0v16q-18 10-36 0z" className="fill-ivory-shade" />
      <path d="M100 214v56" className="stroke-marigold" strokeWidth="3" />
      <path
        d="M100 224h0M100 240h0M100 256h0"
        className="stroke-marigold-deep"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path d="M124 201c12 20 14 44 12 69h30c0-34-12-58-42-69z" className="fill-peacock" />
      <path
        d="M130 208c10 20 12 40 11 62"
        className="fill-none stroke-marigold"
        strokeWidth="2.5"
      />
      <path
        d="M76 203q24 62 48 0"
        className="fill-none stroke-marigold"
        strokeWidth="8"
        strokeDasharray="0 8.5"
        strokeLinecap="round"
      />
      <circle cx="65" cy="132" r="8" className="fill-skin-shade" />
      <circle cx="135" cy="132" r="8" className="fill-skin-shade" />
      <path d="M66 112c0 48 16 72 34 72s34-24 34-72c-10-16-58-16-68 0z" className="fill-skin" />
      <path
        d="M65 126c0 42 17 63 35 63s35-21 35-63c-5 14-11 21-18 22-9-5-25-5-34 0-7-1-13-8-18-22z"
        className="fill-midnight-deep"
      />
      <path d="M89 157q11-3 22 0-11 11-22 0z" className="fill-skin-shade" />
      <path
        d="M100 124l-5 18q5 4 10 0"
        className="fill-none stroke-skin-shade"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <g className="fill-none stroke-midnight-deep" strokeLinecap="round">
        <path d="M73 119q9-6 18-1M109 118q9-5 18 1" strokeWidth="3.4" />
        <path d="M75 129q8 6 15 0M110 129q8 6 15 0" strokeWidth="2.4" />
      </g>
      <path
        d="M57 114c-10-40 14-68 46-68 34 0 52 28 40 68-22-16-64-16-86 0z"
        className="fill-marigold"
      />
      <path
        d="M57 114c-3-14-2-26 3-36 24-4 56 6 83 36-22-16-64-16-86 0z"
        className="fill-marigold-deep"
      />
      <path
        d="M66 66c26-4 58 8 79 34M78 54c24-2 50 8 68 30"
        className="fill-none stroke-marigold-light"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M97 72c-8-22 0-40 22-52-2 10 6 14 2 24-4 12-12 20-24 28z"
        className="fill-peacock-soft"
      />
      <path
        d="M99 68c0-16 6-28 16-38"
        className="fill-none stroke-ivory"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M98 66c10 10 10 20 0 30-10-10-10-20 0-30z" className="fill-ivory" />
      <circle cx="98" cy="82" r="4" className="fill-peacock" />
    </g>
  );
}
