import { HardhatUserConfig } from "hardhat/config";

const config: HardhatUserConfig = {
  networks: {
    tenderly_katana: {
      url: "https://virtual.katana.eu.rpc.tenderly.co/mayrisa/project/187e21-b5376c",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
};

export default config;
