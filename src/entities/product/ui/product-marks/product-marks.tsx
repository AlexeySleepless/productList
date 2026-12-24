import { MARK_ORDER, startConfig } from './config';
import { Mark } from './entities/mark';
import type { ProductMarksProps } from './types';

export const ProductMarks = ({ product }: ProductMarksProps) => {
    const { important, favorite } = product;
    if (!(important || favorite)) {
        return null;
    }
    const marks = MARK_ORDER.filter(mark => product[mark]);
    const CSS = startConfig({ color: marks[0] });

    return (
        <div className="flex absolute top-0 left-0 right-0">
            <div className={CSS}></div>
            {marks.map(property => (
                <Mark type={property} key={property} />
            ))}
        </div>
    );
};
