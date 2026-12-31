import { npubEncode } from 'nostr-tools/nip19';
export const reactionEventKind = 17;
export const expansionThreshold = 5;
export const urlToLinkEvent = 'https://njump.me';
export const defaultRelays = ['wss://relay.primal.net/', 'wss://relay.ditto.pub/'];
export const profileRelays = ['wss://user.kindpag.es/', 'wss://directory.yabu.me/'];
export const defaultReaction = '⭐';
export const getRoboHashURL = (pubkey: string) => {
	return `https://robohash.org/${npubEncode(pubkey)}?set=set4`;
};
