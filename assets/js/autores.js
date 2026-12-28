// Nombres con que cada historiador aparece en las referencias de las preguntas. El id es el de historiadores/datos-historiadores.js.
import { esc } from './comun.js';

export const NOMBRES = {
  hobsbawm: ['Hobsbawm'], arendt: ['Arendt'], gay: ['Claudio Gay'], 'barros-arana': ['Barros Arana'],
  edwards: ['Alberto Edwards'], encina: ['Francisco Antonio Encina', 'Francisco Encina'], eyzaguirre: ['Jaime Eyzaguirre'], vial: ['Gonzalo Vial'],
  'ramirez-necochea': ['Ramírez Necochea'], gongora: ['Mario Góngora'], villalobos: ['Sergio Villalobos'], 'de-ramon': ['Armando de Ramón'], heise: ['Julio Heise'],
  salazar: ['Gabriel Salazar'], pinto: ['Julio Pinto'], grez: ['Sergio Grez'], garces: ['Mario Garcés'], bengoa: ['José Bengoa'],
  'jocelyn-holt': ['Jocelyn-Holt'], correa: ['Sofía Correa'], gazmuri: ['Cristián Gazmuri'], stuven: ['Ana María Stuven'], serrano: ['Sol Serrano'], sagredo: ['Rafael Sagredo'],
  'collier-sater': ['Simon Collier', 'William F. Sater', 'William Sater'], moulian: ['Tomás Moulian'], 'cariola-sunkel': ['Carmen Cariola', 'Osvaldo Sunkel'], meller: ['Patricio Meller']
};
const ROTULO = { 'collier-sater': 'Collier y Sater', 'cariola-sunkel': 'Cariola y Sunkel' };
export const autoresEn = textos => Object.keys(NOMBRES).filter(id => NOMBRES[id].some(n => textos.some(t => t.includes(n))));
// Se abre en otra pestaña para no perder la pregunta.
export const enlacesAutores = textos => {
  const l = autoresEn(textos);
  return l.length ? `<span class="autores">${l.map(id => `<a href="/historiadores/#${id}" target="_blank" rel="noopener">${ROTULO[id] ? 'Quiénes son' : 'Quién es'} ${esc(ROTULO[id] || NOMBRES[id][0])}</a>`).join('')}</span>` : '';
};
