import { LitElement, html, css } from 'lit';

export class Ex6UserCard extends LitElement {
  static styles = css`
    .u{display:flex;gap:12px;align-items:center}
    .avatar{
      width:44px;
      height:44px;
      border-radius:50%;
      display:grid;
      place-items:center;
      font-weight:700;
      border:2px solid var(--accent);color:var(--accent2);
      background:rgba(123,97,255,.12)
    }
    .meta small{opacity:.7}
  `;
  static properties = { nombre: {type:String}, rol:{type:String} };
  render(){
    const ini = (this.nombre?.[0] ?? '?').toUpperCase();
    return html`
      <div class="u">
        <div class="avatar">${ini}</div>
        <div class="meta">
          <div>${this.nombre ?? 'Usuario'}</div>
          <small>${this.rol ?? '—'}</small>
        </div>
      </div>
    `;
  }
}
customElements.define('ex6-user-card', Ex6UserCard);
