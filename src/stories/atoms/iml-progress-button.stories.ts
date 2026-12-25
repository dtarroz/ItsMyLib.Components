import { makeMeta, makeStory } from '../lib/make-story.js';
import '../../components/iml-progress-button.js';

const meta = makeMeta({
    tag: 'iml-progress-button',
    description: 'Bouton avec une barre de progression intégrée : sa couleur de fond se remplit en fonction d\'une valeur de progression en pourcentage',
    attributes: [
        {
            name: 'mode',
            description: 'Le mode de rendu du bouton',
            control: 'radio',
            options: ['primary'],
            type: 'string',
            defaultValue: 'primary'
        },
        {
            name: 'progress',
            description: 'La valeur de progression du bouton, comprise entre 0 et 100',
            control: 'number',
            type: 'number',
            defaultValue: 0
        },
        {
            name: 'redirect-to-url',
            description: 'L\'url de redirection après le clic sur le bouton, seulement si l\'événement n\'a pas été explicitement annulé',
            control: 'text',
            type: 'string'
        },
        {
            name: 'status',
            description: 'L\'état du rendu du bouton',
            control: 'radio',
            options: ['active', 'inactive', 'disabled'],
            type: 'string',
            defaultValue: 'active'
        }
    ],
    slots: [
        {
            name: '><',
            description: 'Le contenu du bouton'
        }
    ],
    methods: [
        {
            name: 'click',
            description: 'Déclenche l\'événement `click` sur le bouton'
        }
    ],
    events: [
        {
            name: 'iml-progress-button:click',
            description: 'Evénement sur le clic du bouton'
        }
    ],
    css: [
        {
            name: '--iml-button-font-size',
            description: 'La taille du texte contenu dans le bouton',
            defaultValue: '0.91rem'
        }
    ]
});

// noinspection JSUnusedGlobalSymbols
export default { title: 'Atoms/<iml-progress-button>', ...meta };

// noinspection JSUnusedGlobalSymbols
export const Active = makeStory({
    meta: meta,
    description: 'Progression à différents pourcentages, mode primary actif',
    items: [
        {
            '><': '0 %',
            'progress': 0
        },
        {
            '><': '25 %',
            'progress': 25
        },
        {
            '><': '50 %',
            'progress': 50
        },
        {
            '><': '75 %',
            'progress': 75
        },
        {
            '><': '100 %',
            'progress': 100
        }
    ]
});

// noinspection JSUnusedGlobalSymbols
export const Inactive = makeStory({
    meta: meta,
    description: 'Progression avec le bouton inactif',
    items: [
        {
            '><': 'Primary',
            'progress': 50,
            'status': 'inactive'
        }
    ]
});

// noinspection JSUnusedGlobalSymbols
export const Disabled = makeStory({
    meta: meta,
    description: 'Progression avec le bouton désactivé',
    items: [
        {
            '><': 'Primary',
            'progress': 100,
            'status': 'disabled'
        }
    ]
});

// noinspection JSUnusedGlobalSymbols
export const Chargement = makeStory({
    meta: meta,
    description: 'Progression animée par script (de 0 à 100 %)',
    items: [
        {
            '><': 'Chargement...',
            'progress': 0
        }
    ],
    script: `
        (function () {
            const btn = document.querySelector('iml-progress-button');
            if (!btn) return;
            let progression = 0;
            const interval = setInterval(() => {
                progression = Math.min(100, progression + 5);
                btn.progress = progression;
                if (progression >= 100)
                    clearInterval(interval);
            }, 300);
        })();
    `
});
