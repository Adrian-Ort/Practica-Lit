import { LitElement, html, css } from 'lit';

export class Ex3Todos extends LitElement {
  static styles = css`
    ul{margin:8px 0 0;padding-left:18px}
    li{margin:4px 0}
  `;
  static properties = { todos: { type: Array } };
  constructor(){ super(); this.todos = []; }
  #add(e){
    e.preventDefault();
    const i = this.renderRoot.querySelector('input');
    const text = i.value.trim();
    if(!text) return;
    this.todos = [...this.todos, text];
    i.value = '';
  }
  render(){
    return html`
      <form @submit=${this.#add}>
        <input placeholder="Nueva tarea" />
        <button>Agregar</button>
      </form>
      <ul>${this.todos.map(t=>html`<li>${t}</li>`)}</ul>
    `;
  }
}
customElements.define('ex3-todos', Ex3Todos);
