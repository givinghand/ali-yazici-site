// WebSub: beslemede hub ve kendi adresi yazılır; yayından sonra Yayınla iş akışı hub'a haber verir
export const HUB = 'https://pubsubhubbub.appspot.com/';
export const ATOM = { atom: 'http://www.w3.org/2005/Atom' };
export const hubBag = (self: string) => `<atom:link rel="hub" href="${HUB}"/><atom:link rel="self" type="application/rss+xml" href="${self}"/>`;
