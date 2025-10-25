import { LitElement, html, css } from 'lit';

export class Ex2Toggle extends LitElement {
  static styles = css`
    .row{display:inline-flex;align-items:center;gap:10px}
    .hint{opacity:.7}
  `;
  static properties = { light: { type: Boolean } };
  constructor(){ super(); this.light = false; }
  updated(changed){
    if (changed.has('light')) {
      const r = document.documentElement;
      if (this.light) r.setAttribute('data-theme','light');
      else r.removeAttribute('data-theme');
    }
  }
  render(){
    return html`
      <div class="row">
        <label>
          <input type="checkbox" .checked=${this.light} @change=${e=>this.light=e.target.checked}>
          Tema claro
        </label>
        <span class="hint">${this.light ? '(activo)' : '(oscuro por defecto)'}</span>
      </div>
    `;
  }
}
customElements.define('ex2-toggle', Ex2Toggle);
