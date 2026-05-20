import 'swagger-ui-react/swagger-ui.css';
import React, {lazy, Suspense} from 'react';

const SwaggerUI = lazy(() => import('swagger-ui-react'));

/**
 * API Swagger page.
 */
const ApiDocPage: React.FC = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <div className="api-doc-page">
                <SwaggerUI url="https://herbarium.biodiversity.cz/api/public/v1/openapi/meta"/>
            </div>
        </Suspense>
    );
};

export default ApiDocPage;