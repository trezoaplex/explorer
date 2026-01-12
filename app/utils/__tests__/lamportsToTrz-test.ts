import { LAMPORTS_PER_TRZ, lamportsToTrz } from '@utils/index';

describe('lamportsToTrz', () => {
    it('0 lamports', () => {
        expect(lamportsToTrz(0)).toBe(0.0);
        expect(lamportsToTrz(BigInt(0))).toBe(0.0);
    });

    it('1 lamport', () => {
        expect(lamportsToTrz(1)).toBe(0.000000001);
        expect(lamportsToTrz(BigInt(1))).toBe(0.000000001);
        expect(lamportsToTrz(-1)).toBe(-0.000000001);
        expect(lamportsToTrz(BigInt(-1))).toBe(-0.000000001);
    });

    it('1 TRZ', () => {
        expect(lamportsToTrz(LAMPORTS_PER_TRZ)).toBe(1.0);
        expect(lamportsToTrz(BigInt(LAMPORTS_PER_TRZ))).toBe(1.0);
        expect(lamportsToTrz(-LAMPORTS_PER_TRZ)).toBe(-1.0);
        expect(lamportsToTrz(BigInt(-LAMPORTS_PER_TRZ))).toBe(-1.0);
    });

    it('u64::MAX lamports', () => {
        expect(lamportsToTrz(2n ** 64n)).toBe(18446744073.709553);
        expect(lamportsToTrz(-(2n ** 64n))).toBe(-18446744073.709553);
    });
});
