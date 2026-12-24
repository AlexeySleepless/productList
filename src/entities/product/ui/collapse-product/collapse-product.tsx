import { useState } from 'react';
import { ProductLayout } from '../product-layout';
import type { CollapseProductProps } from './types';
import { Button } from '@shared/ui/button';
import { SvgIcon } from '@shared/ui/svgIcon';
import { BUTTON_PATH, DURATION_CSS, EXCLUDE_SELECTORS } from './config';
import { cx } from 'class-variance-authority';

export const CollapseProduct = ({
    product,
    updateAction,
    deleteAction,
    toggleAction,
    infoUI,
}: CollapseProductProps) => {
    const [isExpanded, setIsExpaned] = useState<boolean>(false);

    const handleExpandClick = () => {
        setIsExpaned(prev => !prev);
    };

    const label = isExpanded ? 'Свернуть описание' : 'Открыть описание';

    const iconCss = cx(`transition-transform flex ${DURATION_CSS}`, {
        'rotate-180': isExpanded,
    });

    const showAction = (
        <Button onClick={handleExpandClick} aria-label={label}>
            <span className={iconCss}>
                <SvgIcon>{BUTTON_PATH}</SvgIcon>
            </span>
        </Button>
    );

    const collapsCSS = cx(`grid transition-all ${DURATION_CSS}`, {
        'grid-rows-[0fr]': !isExpanded,
        'grid-rows-[1fr]': isExpanded,
    });

    const info = (
        <div
            className={collapsCSS}
            onClick={event => {
                const target = event.target;
                if (
                    target instanceof Element &&
                    target.closest(EXCLUDE_SELECTORS)
                ) {
                    return;
                }
                setIsExpaned(false);
            }}
        >
            <div className="overflow-hidden min-h-0">{infoUI}</div>
        </div>
    );
    return (
        <ProductLayout
            product={product}
            updateAction={updateAction}
            deleteAction={deleteAction}
            toggleAction={toggleAction}
            infoUI={{
                showAction,
                info,
            }}
        />
    );
};
