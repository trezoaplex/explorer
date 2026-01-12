import { SolBalance } from '@components/common/TrzBalance';
import { BigNumber } from 'bignumber.js';
import React from 'react';

export function BalanceDelta({ delta, isTrz = false }: { delta: BigNumber; isTrz?: boolean }) {
    let trzs;

    if (isTrz) {
        trzs = <SolBalance lamports={Math.abs(delta.toNumber())} />;
    }

    if (delta.gt(0)) {
        return <span className="badge bg-success-soft">+{isTrz ? trzs : delta.toString()}</span>;
    } else if (delta.lt(0)) {
        return <span className="badge bg-warning-soft">{isTrz ? <>-{trzs}</> : delta.toString()}</span>;
    }

    return <span className="badge bg-secondary-soft">0</span>;
}
