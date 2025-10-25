import { LitElement, html } from 'lit';

export class Ex5Clock extends LitElement {
  static properties = { now: { type: String } };
  constructor(){ super(); this.now = new Date().toLocaleTimeString(); }
  connectedCallback(){
    super.connectedCallback();
    this._t = setInterval(()=> this.now = new Date().toLocaleTimeString(), 1000);
  }
  disconnectedCallback(){ super.disconnectedCallback(); clearInterval(this._t); }
  createRenderRoot(){ return this; } // usa los estilos globales
  render(){ return html`<strong>${this.now}</strong>`; }
}
customElements.define('ex5-clock', Ex5Clock);
