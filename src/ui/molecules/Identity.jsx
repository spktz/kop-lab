import { Layout } from '../atoms/Layout';
import { Text } from '../atoms/Text';

export function Identity({ title, image, imageAlt = '', description }) {
    return (
        <Layout variant="row">
            {image && <img className="ui-flag" src={image} alt={imageAlt} />}
            <div>
                <Text as="h2" variant="display">{title}</Text>
                {description && <Text variant="muted">{description}</Text>}
            </div>
        </Layout>
    );
}
