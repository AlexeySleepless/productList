import type { ProductParams } from '@entities/product/model/types';
import type { ChangeProperties } from '@shared/lib';

interface InfoUI {
    showAction: React.ReactNode;
    info: React.ReactNode;
}

export type ProductLayoutProps = ChangeProperties<
    ProductParams,
    {
        infoUI: InfoUI;
    }
>;
