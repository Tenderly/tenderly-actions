import { Network } from './networks';

/**
 * Networks supported by Web3 Gateways
 */
export type GatewayNetwork = Extract<Network,
    Network.AF_NEXUS_MAINNET |
    Network.AF_NEXUS_TESTNET |
    Network.ALPEN |
    Network.ALPEN_TESTNET |
    Network.AMOY |
    Network.ARBITRUM |
    Network.ARBITRUM_SEPOLIA |
    Network.ARC |
    Network.ARC_TESTNET |
    Network.AVA |
    Network.BASE |
    Network.BASE_SEPOLIA |
    Network.BEPOLIA |
    Network.BERACHAIN |
    Network.BOB |
    Network.BOBA_ETHEREUM |
    Network.BOBA_SEPOLIA |
    Network.BOB_TESTNET |
    Network.BSC |
    Network.BSC_TESTNET |
    Network.CELO |
    Network.CELO_SEPOLIA |
    Network.CFX_ESPACE |
    Network.CFX_ESPACE_TESTNET |
    Network.FLARE |
    Network.FRAXTAL |
    Network.FRAXTAL_HOODI |
    Network.FUJI |
    Network.GNOSIS |
    Network.GNOSIS_CHAIN |
    Network.GNOSIS_CHIADO_TESTNET |
    Network.HOODI |
    Network.IMMUTABLE |
    Network.IMMUTABLE_TESTNET |
    Network.INK |
    Network.INK_SEPOLIA |
    Network.KATANA |
    Network.KATANA_BOKUTO |
    Network.LENS |
    Network.LENS_SEPOLIA |
    Network.LINEA |
    Network.LINEA_SEPOLIA |
    Network.MAINNET |
    Network.MANTLE |
    Network.MANTLE_SEPOLIA |
    Network.MEGAETH |
    Network.MONAD |
    Network.MONAD_TESTNET |
    Network.MORPH |
    Network.MORPH_HOODI |
    Network.OMEGA_13 |
    Network.OPTIMISTIC |
    Network.OPTIMISTIC_SEPOLIA |
    Network.PLASMA |
    Network.PLASMA_TESTNET |
    Network.POLYGON |
    Network.ROBINHOOD_CHAIN |
    Network.ROBINHOOD_CHAIN_TESTNET |
    Network.RONIN |
    Network.RONIN_TESTNET |
    Network.SCROLL |
    Network.SEPOLIA |
    Network.SONEIUM |
    Network.SONEIUM_MINATO |
    Network.SONIC |
    Network.SONIC_TESTNET |
    Network.STABLE_TESTNET |
    Network.TAIKO |
    Network.TAIKO_HOODI |
    Network.TEMPO |
    Network.TEMPO_MODERATO_TESTNET |
    Network.UNICHAIN |
    Network.UNICHAIN_SEPOLIA |
    Network.XLAYER |
    Network.XLAYER_TESTNET |
    Network.ZKSYNC |
    Network.ZKSYNC_SEPOLIA
> 