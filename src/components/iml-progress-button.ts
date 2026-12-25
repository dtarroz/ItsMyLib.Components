import { ImlHTMLElement } from './lib/iml-html-element.js';
import { customElement, property } from './lib/decorators.js';

type TypeCustomEventImlProgressButton = 'iml-progress-button:click';

@customElement('iml-progress-button')
export class ImlProgressButton extends ImlHTMLElement<TypeCustomEventImlProgressButton> {

    private $button: HTMLButtonElement | null = null;

    /** Le mode de rendu du bouton */
    @property({ render: true }) mode: 'primary' = 'primary';

    /** L'url de redirection après le clic sur le bouton, seulement si l'événement n'a pas été explicitement annulé */
    @property() redirectToUrl?: string;

    /** L'état du rendu du bouton */
    @property({ render: true }) status: 'active' | 'inactive' | 'disabled' = 'active';

    /** La valeur de progression du bouton, comprise entre 0 et 100 */
    @property({ render: true, type: 'number' }) progress: number = 0;

    /** Déclenche l'événement click sur le bouton */
    override click() {
        this.$button?.click();
    }

    protected override html() {
        const progress = Math.max(0, Math.min(100, this.progress ?? 0));
        return `<button class="${this.mode} ${this.status}" style="--iml-progress-button-progress: ${progress}%">
                    <div class="progress-track"><div class="progress-fill"></div></div>
                    <span class="button-content"><slot></slot></span>
                </button>`;
    }

    protected override renderUpdated() {
        this.$button = this.queryShadowSelector('button')!;
        this.$button.addEventListener('click', (event) => {
            if (this.status == 'active') {
                if (!this.dispatchCustomEvent('iml-progress-button:click', { cancelable: true }))
                    event.preventDefault();
                else if (this.redirectToUrl)
                    document.location = this.redirectToUrl;
            }
        });
    }

    protected override css() {
        return `
        <!--suppress CssUnresolvedCustomProperty -->
        <style>
            :host {
                display: inline-block;
                width: 150px;
            }
            
            button {
                position: relative;
                padding: 12px;
                border-radius: 7px;
                border: 0;
                width: 100%;
                font-family: Arial, sans-serif;
                font-weight: bold;
                font-size: var(--iml-button-font-size, 0.91rem);
                overflow: hidden;
            }
            
            .button-content {
                position: relative;
                z-index: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 100%;
            }
            
            .progress-track {
                position: absolute;
                inset: 0;
            }
            
            .progress-fill {
                position: absolute;
                top: 0;
                left: 0;
                bottom: 0;
                width: var(--iml-progress-button-progress, 0%);
                transition: width 0.3s ease;
            }
            
            .primary {
                color: #161616;
                background-color: hsl(60, 94%, 42%);
            }
            
            .primary .progress-fill {
                background-color: hsl(60, 94%, 52%);
            }
            
            .primary.active:hover {
                background-color: hsl(60, 94%, 47%);
            }
            
            .primary.active:hover .progress-fill {
                background-color: hsl(60, 94%, 57%);
            }
            
            .active:hover {
                cursor: pointer;
            }
            
            .disabled {
                opacity: 0.5;
                cursor: default;
            }
            
            .inactive .progress-fill {
                opacity: 0.6;
            }
        </style>`;
    }
}
