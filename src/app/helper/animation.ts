import {
    animate,
    AUTO_STYLE,
    state,
    style,
    transition,
    trigger,
} from '@angular/animations';

const DURATION: number = 250;

const COLLAPSE = trigger('collapse', [
    state(
        'false',
        style({ height: AUTO_STYLE, visibility: AUTO_STYLE, opacity: 1 })
    ),
    state('true', style({ height: '0', visibility: 'hidden', opacity: 0, marginBottom: '0' })),
    transition('false => true', animate(DURATION + 'ms ease-out')),
    transition('true => false', animate(DURATION + 'ms ease')),
]);

export { COLLAPSE };
