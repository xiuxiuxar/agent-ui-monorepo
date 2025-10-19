import { Navbar } from '@agent-ui-monorepo/ui-navbar';
import { GlobalStyles } from '@agent-ui-monorepo/ui-theme';
import { App as AntdApp, Flex } from 'antd';

import { ErrorBoundary } from './components/ErrorBoundary';
import { Portfolio } from './components/Portfolio/Portfolio';
import { usePortfolio } from './hooks/usePortfolio';
import { agentType } from './utils/agentMap';

const App = () => {
  const { isLoading: isPortfolioLoading, data: portfolio } = usePortfolio();

  return (
    <ErrorBoundary>
      <AntdApp>
        <Flex vertical style={{ width: '100%', minHeight: '100vh', paddingBottom: 24 }} gap={24}>
          <Navbar
            isLoading={isPortfolioLoading}
            agentType={agentType}
            userAddress={portfolio?.address}
          />
          <Flex
            vertical
            gap={24}
            style={{ minWidth: '760px', maxWidth: '760px', margin: '0 auto' }}
          >
            <Portfolio />
            {/* <WithdrawAgentsFunds /> */}
          </Flex>
        </Flex>
        <GlobalStyles />
      </AntdApp>
    </ErrorBoundary>
  );
};

export default App;
