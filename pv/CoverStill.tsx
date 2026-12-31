import {Still,registerRoot} from 'remotion';
import {portrait, star} from './src/Tianyi';

const Cover=()=>(
<svg width="4000" height="4000" viewBox="166 11 502 502">
  <defs>
    <radialGradient id="sky" cx=".59" cy=".45" r=".77">
      <stop stopColor="#ffffff"/>
      <stop offset=".59" stopColor="#fafbf9"/>
      <stop offset="1" stopColor="#e7edf0"/>
    </radialGradient>
  </defs>
  <rect x="166" y="11" width="502" height="502" fill="url(#sky)"/>
  <g stroke="#438ebb" fill="none" transform="translate(347 252)" strokeWidth=".64">
    <circle r="203" opacity=".14"/>
    <circle r="231" opacity=".18"/>
    <circle r="260" opacity=".23" strokeDasharray="132 10 2 10" transform="rotate(29)"/>
    <circle r="290" opacity=".21" strokeWidth="3.2" strokeDasharray=".8 7.5"/>
    <circle r="322" opacity=".22"/>
  </g>
  <g fill="none" stroke="#5c98ba" opacity=".21" strokeWidth=".68">
    <path d="M99 431Q471 530 735 344"/>
    <path d="M79 454Q407 496 732 406"/>
    <path d="M55 471Q414 473 742 466"/>
  </g>
  {[[224,53,3],[531,61,3],[579,249,4.2],[650,313,2.6],[588,414,6],[284,411,3],[627,98,2.8],[195,361,3.4],[515,362,2]].map(([x,y,s])=><g key={x} opacity=".45">{star(x,y,s,'#639fc4')}</g>)}
  <g transform="rotate(-.25 365 248)">{portrait(365,.097,false)}</g>

  {star(579,149,32)}
</svg>);
registerRoot(()=> <Still id="ProfileCover" width={4000} height={4000} component={Cover}/>);
