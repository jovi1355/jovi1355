const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Counter", function () {
  async function deployCounter() {
    const Counter = await ethers.getContractFactory("Counter");
    const counter = await Counter.deploy();
    await counter.waitForDeployment();
    return counter;
  }

  it("starts at zero", async function () {
    const counter = await deployCounter();
    expect(await counter.getCount()).to.equal(0);
  });

  it("increments the counter", async function () {
    const counter = await deployCounter();
    await counter.increment();
    expect(await counter.getCount()).to.equal(1);
  });

  it("allows setting the counter", async function () {
    const counter = await deployCounter();
    await counter.setCount(42);
    expect(await counter.getCount()).to.equal(42);
  });

  it("emits Incremented when incremented", async function () {
    const counter = await deployCounter();
    await expect(counter.increment())
      .to.emit(counter, "Incremented")
      .withArgs(1);
  });
});
