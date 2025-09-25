import { ethers } from 'ethers'

// Recipe NFT Contract ABI
export const RECIPE_NFT_ABI = [
  // ERC721 standard functions
  'function balanceOf(address owner) view returns (uint256)',
  'function ownerOf(uint256 tokenId) view returns (address)',
  'function safeTransferFrom(address from, address to, uint256 tokenId)',
  'function transferFrom(address from, address to, uint256 tokenId)',
  'function approve(address to, uint256 tokenId)',
  'function getApproved(uint256 tokenId) view returns (address)',
  'function setApprovalForAll(address operator, bool approved)',
  'function isApprovedForAll(address owner, address operator) view returns (bool)',
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function tokenURI(uint256 tokenId) view returns (string)',

  // Recipe-specific functions
  'function mintRecipe(address to, string memory title, string memory description, string memory ingredients, string memory instructions, string memory imageUrl) returns (uint256)',
  'function getRecipe(uint256 tokenId) view returns (string memory title, string memory description, string memory ingredients, string memory instructions, string memory imageUrl, address creator, uint256 createdAt)',
  'function updateRecipe(uint256 tokenId, string memory title, string memory description, string memory ingredients, string memory instructions, string memory imageUrl)',
  'function burnRecipe(uint256 tokenId)',

  // Events
  'event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)',
  'event Approval(address indexed owner, address indexed approved, uint256 indexed tokenId)',
  'event ApprovalForAll(address indexed owner, address indexed operator, bool approved)',
  'event RecipeMinted(uint256 indexed tokenId, address indexed creator, string title)',
  'event RecipeUpdated(uint256 indexed tokenId, string title)',
  'event RecipeBurned(uint256 indexed tokenId)',
]

export interface RecipeNFTData {
  title: string
  description: string
  ingredients: string
  instructions: string
  imageUrl: string
  creator: string
  createdAt: number
}

// Contract addresses for different networks
export const RECIPE_NFT_CONTRACT_ADDRESSES = {
  // Base Mainnet
  8453: '0x0000000000000000000000000000000000000000', // TODO: Deploy contract and update address
  // Base Sepolia (Testnet)
  84532: '0x0000000000000000000000000000000000000000', // TODO: Deploy contract and update address
} as const

export function getRecipeNFTContract(networkId: number, signer?: ethers.Signer) {
  const address = RECIPE_NFT_CONTRACT_ADDRESSES[networkId as keyof typeof RECIPE_NFT_CONTRACT_ADDRESSES]
  if (!address || address === '0x0000000000000000000000000000000000000000') {
    throw new Error(`Recipe NFT contract not deployed on network ${networkId}`)
  }

  if (signer) {
    return new ethers.Contract(address, RECIPE_NFT_ABI, signer)
  }

  // For read-only operations, we can use a provider
  const provider = new ethers.JsonRpcProvider(getRpcUrl(networkId))
  return new ethers.Contract(address, RECIPE_NFT_ABI, provider)
}

function getRpcUrl(networkId: number): string {
  switch (networkId) {
    case 8453: // Base Mainnet
      return 'https://mainnet.base.org'
    case 84532: // Base Sepolia
      return 'https://sepolia.base.org'
    default:
      throw new Error(`Unsupported network: ${networkId}`)
  }
}

export async function mintRecipeNFT(
  contract: ethers.Contract,
  to: string,
  title: string,
  description: string,
  ingredients: string,
  instructions: string,
  imageUrl: string
): Promise<number> {
  const tx = await contract.mintRecipe(to, title, description, ingredients, instructions, imageUrl)
  const receipt = await tx.wait()
  const event = receipt.logs.find((log: any) => log.eventName === 'RecipeMinted')
  return event?.args?.tokenId?.toNumber()
}

export async function getRecipeData(contract: ethers.Contract, tokenId: number): Promise<RecipeNFTData> {
  const [title, description, ingredients, instructions, imageUrl, creator, createdAt] =
    await contract.getRecipe(tokenId)

  return {
    title,
    description,
    ingredients,
    instructions,
    imageUrl,
    creator,
    createdAt: createdAt.toNumber(),
  }
}

