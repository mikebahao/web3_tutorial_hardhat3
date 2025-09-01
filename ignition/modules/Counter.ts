import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("CounterModule", (m) => {
  const counter = m.contract("Counter");
  const fundMe = m.contract("FundMe",[10]);

  m.call(counter, "incBy", [5n]);
  m.call(counter, "inc");

  m.call(fundMe, "getChainlinkDataFeedLatestAnswer");

  return { counter, fundMe };
});
