import contractAddress from "./contract-address.json";

export const KRUMP_SOUL_ADDRESS = contractAddress.address;

export type Soul = {
  tokenId: number;
  owner: string;
  characterName: string;
  fam: string;
  archetype: string;
  clipCID: string;
  soulSheetCID: string;
  metadataHash: string;
  parentTokenId: number;
  verified: boolean;
  mintedAt: string;
  txHash: string;
};

const STORAGE_KEY = "krumpfam.souls.v1";

function readSouls(): Soul[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Soul[];
  } catch {
    return [];
  }
}

function writeSouls(souls: Soul[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(souls));
}

function ensureSeeds() {
  const souls = readSouls();
  if (souls.length > 0) return;
  const seed: Soul[] = [
    {
      tokenId: 1,
      owner: "0x2700F6A3e505402C9daB154C5c6ab9cAEC98EF1F",
      characterName: "Tight Eyez",
      fam: "Street Kingdom",
      archetype: "Bad Guy",
      clipCID: "0g://seed-tight-eyez",
      soulSheetCID: "0g://sheet-tight-eyez",
      metadataHash: "0xseed1",
      parentTokenId: 0,
      verified: true,
      mintedAt: new Date().toISOString(),
      txHash: "0xseedtx1"
    },
    {
      tokenId: 2,
      owner: "0x2700F6A3e505402C9daB154C5c6ab9cAEC98EF1F",
      characterName: "Big Mijo",
      fam: "Street Kingdom",
      archetype: "Machine",
      clipCID: "0g://seed-big-mijo",
      soulSheetCID: "0g://sheet-big-mijo",
      metadataHash: "0xseed2",
      parentTokenId: 0,
      verified: true,
      mintedAt: new Date().toISOString(),
      txHash: "0xseedtx2"
    }
  ];
  writeSouls(seed);
}

async function sha256(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return `0x${Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")}`;
}

export async function uploadToOgStorage(blob: Blob): Promise<{ cid: string }> {
  const text = await blob.text();
  const digest = await sha256(text);
  return { cid: `0g://${digest.slice(2)}` };
}

export async function mintSoul(input: {
  owner: string;
  characterName: string;
  fam: string;
  archetype: string;
  parentTokenId: number;
  soulSheet: string;
}): Promise<Soul> {
  ensureSeeds();
  const souls = readSouls();
  const tokenId = (souls.at(-1)?.tokenId ?? 0) + 1;
  const clipCID = (await uploadToOgStorage(new Blob(["mock clip"]))).cid;
  const soulSheetCID = (await uploadToOgStorage(new Blob([input.soulSheet]))).cid;
  const metadataHash = await sha256(input.soulSheet);
  const soul: Soul = {
    tokenId,
    owner: input.owner,
    characterName: input.characterName,
    fam: input.fam,
    archetype: input.archetype,
    clipCID,
    soulSheetCID,
    metadataHash,
    parentTokenId: input.parentTokenId,
    verified: input.parentTokenId === 0,
    mintedAt: new Date().toISOString(),
    txHash: `0xmocktx${tokenId}`
  };
  souls.push(soul);
  writeSouls(souls);
  return soul;
}

export async function cosignSoul(tokenId: number) {
  const souls = readSouls();
  const idx = souls.findIndex((s) => s.tokenId === tokenId);
  if (idx < 0) throw new Error("Soul not found");
  souls[idx].verified = true;
  writeSouls(souls);
}

export function getSoul(tokenId: number): Soul | undefined {
  ensureSeeds();
  return readSouls().find((s) => s.tokenId === tokenId);
}

export function getChildren(tokenId: number): Soul[] {
  ensureSeeds();
  return readSouls().filter((s) => s.parentTokenId === tokenId);
}

export function getAllSouls(): Soul[] {
  ensureSeeds();
  return readSouls();
}
