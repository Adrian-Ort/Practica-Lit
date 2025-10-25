import { LitElement, html, css } from 'lit';

export class Ex1Counter extends LitElement {
  static styles = css`
    .wrap{
    display:flex;
    gap:8px;
    align-items:center
    }
    .value{
    min-width:2ch;
    text-align:center;
    font-weight:700
    }
  `;
  static properties = { value: { type: Number } };
  constructor(){ super(); this.value = 0; }
  render(){
    return html`
      <div class="wrap">
        <button @click=${()=>this.value--}>-</button>
        <span class="value">${this.value}</span>
        <button @click=${()=>this.value++}>+</button>
      </div>
    `;
  }
}
customElements.define('ex1-counter', Ex1Counter);
