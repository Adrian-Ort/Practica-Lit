import { LitElement, html, css } from 'lit';

export class Ex4Grades extends LitElement {
  static styles = css`
    form{display:flex;gap:8px;flex-wrap:wrap}
    input[type="number"]{width:90px}
    .tag{
      padding:4px 8px;
      border-radius:999px;
      margin:4px 6px 0 0;
      display:inline-block;
      border:1px solid var(--border);background:rgba(255,255,255,.03)
    }
    .ok{box-shadow: inset 0 0 0 999px rgba(72,213,151,.18)}
    .mid{box-shadow: inset 0 0 0 999px rgba(255,221,87,.18)}
    .bad{box-shadow: inset 0 0 0 999px rgba(255,105,97,.18)}
  `;
  static properties = { grades: { type: Array } };
  constructor(){ super(); this.grades = []; }
  #onSubmit(e){
    e.preventDefault();
    const name = this.renderRoot.querySelector('#name').value.trim();
    const n = Number(this.renderRoot.querySelector('#grade').value);
    if(!name || Number.isNaN(n)) return;
    this.grades = [...this.grades, { nombre:name, calificacion:n }];
    e.target.reset();
  }
  #cls(n){ return n>=8 ? 'ok' : (n>=6 ? 'mid' : 'bad'); }
  render(){
    return html`
      <form @submit=${this.#onSubmit}>
        <input id="name" placeholder="Nombre" />
        <input id="grade" type="number" min="0" max="10" step="0.1" placeholder="Calif." />
        <button>Agregar</button>
      </form>
      <div>
        ${this.grades.map(g=>html`
          <span class="tag ${this.#cls(g.calificacion)}">
            ${g.nombre} — ${g.calificacion}
          </span>
        `)}
      </div>
    `;
  }
}
customElements.define('ex4-grades', Ex4Grades);
