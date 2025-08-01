import React, { useState } from 'react';
import {
  Stack,
  Text,
  Card,
  CardHeader,
  CardPreview,
  CardFooter,
  Button,
  Avatar,
  Badge,
  SearchBox,
  Nav,
  INavLink,
  CommandBar,
  ICommandBarItemProps,
  DetailsList,
  IColumn,
  SelectionMode,
  Panel,
  PanelType,
  ProgressIndicator,
  Pivot,
  PivotItem,
  MessageBar,
  MessageBarType,
  IconButton,
  Separator,
  mergeStyles,
  FontWeights,
  getTheme,
  DefaultPalette,
} from '@fluentui/react';

const theme = getTheme();

// Fluent Design System styles with acrylic materials and depth
const wireframeStyles = {
  container: mergeStyles({
    minHeight: '100vh',
    backgroundColor: theme.palette.neutralLighterAlt,
    fontFamily: theme.fonts.medium.fontFamily,
  }),
  
  headerCard: mergeStyles({
    background: `linear-gradient(135deg, ${DefaultPalette.themePrimary}E6, ${DefaultPalette.themeSecondary}E6)`,
    backdropFilter: 'blur(20px)',
    borderRadius: '8px',
    boxShadow: theme.effects.elevation16,
    color: theme.palette.white,
    padding: '20px',
    marginBottom: '24px',
  }),
  
  dashboardCard: mergeStyles({
    backgroundColor: theme.palette.white,
    borderRadius: '8px',
    boxShadow: theme.effects.elevation8,
    padding: '20px',
    marginBottom: '16px',
    transition: 'all 0.2s ease-in-out',
    ':hover': {
      boxShadow: theme.effects.elevation16,
      transform: 'translateY(-2px)',
    },
  }),
  
  acrylicPanel: mergeStyles({
    backgroundColor: `${theme.palette.white}F0`,
    backdropFilter: 'blur(40px)',
    borderRadius: '12px',
    border: `1px solid ${theme.palette.neutralLight}`,
  }),
  
  cropCard: mergeStyles({
    backgroundColor: theme.palette.white,
    borderRadius: '8px',
    boxShadow: theme.effects.elevation4,
    transition: 'all 0.3s cubic-bezier(0.1, 0.9, 0.2, 1)',
    ':hover': {
      boxShadow: theme.effects.elevation16,
      transform: 'scale(1.02)',
    },
  }),
  
  qualityBadge: mergeStyles({
    borderRadius: '16px',
    padding: '4px 12px',
    fontWeight: FontWeights.semibold,
  }),
};

// Sample data for wireframe
const cropListings = [
  {
    id: 1,
    name: 'Organic Tomatoes',
    farmer: 'John Smith',
    location: 'Kenya',
    quality: 'Premium',
    yield: '2.5 tons',
    currentBid: '$1,250',
    timeLeft: '2h 15m',
    droneScore: 94,
    image: '/placeholder.svg?height=200&width=300',
  },
  {
    id: 2,
    name: 'Sweet Corn',
    farmer: 'Maria Garcia',
    location: 'Guatemala',
    quality: 'Good',
    yield: '1.8 tons',
    currentBid: '$890',
    timeLeft: '5h 42m',
    droneScore: 87,
    image: '/placeholder.svg?height=200&width=300',
  },
  {
    id: 3,
    name: 'Rice Harvest',
    farmer: 'Raj Patel',
    location: 'India',
    quality: 'Premium',
    yield: '4.2 tons',
    currentBid: '$2,100',
    timeLeft: '1h 08m',
    droneScore: 96,
    image: '/placeholder.svg?height=200&width=300',
  },
];

const AgriChainWireframe: React.FC = () => {
  const [selectedView, setSelectedView] = useState('dashboard');
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState<any>(null);

  // Navigation items
  const navItems: INavLink[] = [
    {
      name: 'Dashboard',
      key: 'dashboard',
      icon: 'ViewDashboard',
      onClick: () => setSelectedView('dashboard'),
    },
    {
      name: 'Marketplace',
      key: 'marketplace',
      icon: 'Shop',
      onClick: () => setSelectedView('marketplace'),
    },
    {
      name: 'My Crops',
      key: 'crops',
      icon: 'Plant',
      onClick: () => setSelectedView('crops'),
    },
    {
      name: 'Analytics',
      key: 'analytics',
      icon: 'BarChart4',
      onClick: () => setSelectedView('analytics'),
    },
    {
      name: 'Wallet',
      key: 'wallet',
      icon: 'Money',
      onClick: () => setSelectedView('wallet'),
    },
  ];

  // Command bar items
  const commandBarItems: ICommandBarItemProps[] = [
    {
      key: 'newListing',
      text: 'List Crop',
      iconProps: { iconName: 'Add' },
      onClick: () => setIsPanelOpen(true),
    },
    {
      key: 'scanDrone',
      text: 'Request Drone Scan',
      iconProps: { iconName: 'Drone' },
    },
    {
      key: 'export',
      text: 'Export Data',
      iconProps: { iconName: 'Download' },
    },
  ];

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'Premium':
        return DefaultPalette.green;
      case 'Good':
        return DefaultPalette.yellow;
      default:
        return DefaultPalette.orange;
    }
  };

  const renderDashboard = () => (
    <Stack tokens={{ childrenGap: 20 }}>
      {/* Welcome Header with Acrylic Effect */}
      <div className={wireframeStyles.headerCard}>
        <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
          <Stack>
            <Text variant="xxLarge" styles={{ root: { color: 'white', fontWeight: FontWeights.bold } }}>
              Welcome back, John!
            </Text>
            <Text variant="large" styles={{ root: { color: 'white', opacity: 0.9 } }}>
              Your farm is performing excellently this season
            </Text>
          </Stack>
          <Avatar
            imageUrl="/placeholder.svg?height=60&width=60"
            size={60}
            styles={{ root: { border: '3px solid white' } }}
          />
        </Stack>
      </div>

      {/* Key Metrics Cards */}
      <Stack horizontal tokens={{ childrenGap: 20 }} wrap>
        <Stack.Item grow={1} styles={{ root: { minWidth: '250px' } }}>
          <Card className={wireframeStyles.dashboardCard}>
            <CardHeader
              header={<Text variant="large" styles={{ root: { fontWeight: FontWeights.semibold } }}>Total Revenue</Text>}
            />
            <Stack tokens={{ childrenGap: 8 }}>
              <Text variant="xxLarge" styles={{ root: { color: DefaultPalette.green, fontWeight: FontWeights.bold } }}>
                $12,450
              </Text>
              <Text variant="medium" styles={{ root: { color: DefaultPalette.greenDark } }}>
                +15% from last month
              </Text>
            </Stack>
          </Card>
        </Stack.Item>

        <Stack.Item grow={1} styles={{ root: { minWidth: '250px' } }}>
          <Card className={wireframeStyles.dashboardCard}>
            <CardHeader
              header={<Text variant="large" styles={{ root: { fontWeight: FontWeights.semibold } }}>Active Listings</Text>}
            />
            <Stack tokens={{ childrenGap: 8 }}>
              <Text variant="xxLarge" styles={{ root: { color: DefaultPalette.themePrimary, fontWeight: FontWeights.bold } }}>
                8
              </Text>
              <Text variant="medium">3 ending today</Text>
            </Stack>
          </Card>
        </Stack.Item>

        <Stack.Item grow={1} styles={{ root: { minWidth: '250px' } }}>
          <Card className={wireframeStyles.dashboardCard}>
            <CardHeader
              header={<Text variant="large" styles={{ root: { fontWeight: FontWeights.semibold } }}>Drone Scans</Text>}
            />
            <Stack tokens={{ childrenGap: 8 }}>
              <Text variant="xxLarge" styles={{ root: { color: DefaultPalette.purple, fontWeight: FontWeights.bold } }}>
                24
              </Text>
              <Text variant="medium">Last scan: 2 hours ago</Text>
            </Stack>
          </Card>
        </Stack.Item>
      </Stack>

      {/* Recent Activity */}
      <Card className={wireframeStyles.dashboardCard}>
        <CardHeader
          header={<Text variant="xLarge" styles={{ root: { fontWeight: FontWeights.semibold } }}>Recent Activity</Text>}
        />
        <Stack tokens={{ childrenGap: 12 }}>
          <MessageBar messageBarType={MessageBarType.success}>
            Your tomato listing received a new bid of $1,250
          </MessageBar>
          <MessageBar messageBarType={MessageBarType.info}>
            Drone scan completed for Field #3 - Quality score: 94/100
          </MessageBar>
          <MessageBar messageBarType={MessageBarType.warning}>
            Corn auction ending in 2 hours - Current bid: $890
          </MessageBar>
        </Stack>
      </Card>
    </Stack>
  );

  const renderMarketplace = () => (
    <Stack tokens={{ childrenGap: 20 }}>
      {/* Search and Filters */}
      <Stack horizontal tokens={{ childrenGap: 16 }} verticalAlign="end" wrap>
        <Stack.Item grow={2}>
          <SearchBox
            placeholder="Search crops, farmers, or locations..."
            styles={{ root: { maxWidth: '400px' } }}
          />
        </Stack.Item>
        <Button text="Filter" iconProps={{ iconName: 'Filter' }} />
        <Button text="Sort" iconProps={{ iconName: 'Sort' }} />
      </Stack>

      {/* Crop Listings Grid */}
      <Stack horizontal tokens={{ childrenGap: 20 }} wrap>
        {cropListings.map((crop) => (
          <Stack.Item key={crop.id} styles={{ root: { minWidth: '320px', maxWidth: '400px', flex: '1 1 320px' } }}>
            <Card
              className={wireframeStyles.cropCard}
              onClick={() => {
                setSelectedCrop(crop);
                setIsPanelOpen(true);
              }}
            >
              <CardPreview>
                <img
                  src={crop.image}
                  alt={crop.name}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
              </CardPreview>
              
              <CardHeader
                header={
                  <Stack tokens={{ childrenGap: 8 }}>
                    <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
                      <Text variant="large" styles={{ root: { fontWeight: FontWeights.semibold } }}>
                        {crop.name}
                      </Text>
                      <Badge
                        className={wireframeStyles.qualityBadge}
                        styles={{
                          root: {
                            backgroundColor: getQualityColor(crop.quality),
                            color: 'white',
                          },
                        }}
                      >
                        {crop.quality}
                      </Badge>
                    </Stack>
                    <Text variant="medium" styles={{ root: { color: theme.palette.neutralSecondary } }}>
                      by {crop.farmer} • {crop.location}
                    </Text>
                  </Stack>
                }
              />

              <Stack tokens={{ childrenGap: 12 }} styles={{ root: { padding: '0 16px 16px' } }}>
                <Stack horizontal horizontalAlign="space-between">
                  <Stack>
                    <Text variant="small" styles={{ root: { color: theme.palette.neutralSecondary } }}>
                      Estimated Yield
                    </Text>
                    <Text variant="medium" styles={{ root: { fontWeight: FontWeights.semibold } }}>
                      {crop.yield}
                    </Text>
                  </Stack>
                  <Stack>
                    <Text variant="small" styles={{ root: { color: theme.palette.neutralSecondary } }}>
                      Drone Score
                    </Text>
                    <Text variant="medium" styles={{ root: { fontWeight: FontWeights.semibold, color: DefaultPalette.green } }}>
                      {crop.droneScore}/100
                    </Text>
                  </Stack>
                </Stack>

                <Separator />

                <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
                  <Stack>
                    <Text variant="large" styles={{ root: { fontWeight: FontWeights.bold, color: DefaultPalette.themePrimary } }}>
                      {crop.currentBid}
                    </Text>
                    <Text variant="small" styles={{ root: { color: theme.palette.neutralSecondary } }}>
                      Ends in {crop.timeLeft}
                    </Text>
                  </Stack>
                  <Button primary text="Place Bid" />
                </Stack>
              </Stack>
            </Card>
          </Stack.Item>
        ))}
      </Stack>
    </Stack>
  );

  const renderMyCrops = () => (
    <Stack tokens={{ childrenGap: 20 }}>
      <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
        <Text variant="xxLarge" styles={{ root: { fontWeight: FontWeights.bold } }}>
          My Crop Listings
        </Text>
        <Button primary text="Add New Listing" iconProps={{ iconName: 'Add' }} />
      </Stack>

      <Card className={wireframeStyles.dashboardCard}>
        <Pivot>
          <PivotItem headerText="Active Listings" itemIcon="CheckboxComposite">
            <Stack tokens={{ childrenGap: 16 }} styles={{ root: { paddingTop: '16px' } }}>
              {cropListings.slice(0, 2).map((crop) => (
                <Stack
                  key={crop.id}
                  horizontal
                  horizontalAlign="space-between"
                  verticalAlign="center"
                  styles={{
                    root: {
                      padding: '16px',
                      border: `1px solid ${theme.palette.neutralLight}`,
                      borderRadius: '8px',
                    },
                  }}
                >
                  <Stack horizontal tokens={{ childrenGap: 16 }} verticalAlign="center">
                    <img
                      src={crop.image}
                      alt={crop.name}
                      style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }}
                    />
                    <Stack>
                      <Text variant="large" styles={{ root: { fontWeight: FontWeights.semibold } }}>
                        {crop.name}
                      </Text>
                      <Text variant="medium" styles={{ root: { color: theme.palette.neutralSecondary } }}>
                        Current bid: {crop.currentBid} • {crop.timeLeft} left
                      </Text>
                    </Stack>
                  </Stack>
                  <Stack horizontal tokens={{ childrenGap: 8 }}>
                    <IconButton iconProps={{ iconName: 'Edit' }} title="Edit listing" />
                    <IconButton iconProps={{ iconName: 'View' }} title="View details" />
                    <IconButton iconProps={{ iconName: 'Delete' }} title="Remove listing" />
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </PivotItem>
          
          <PivotItem headerText="Sold" itemIcon="Completed">
            <Stack tokens={{ childrenGap: 16 }} styles={{ root: { paddingTop: '16px' } }}>
              <Text variant="medium" styles={{ root: { color: theme.palette.neutralSecondary } }}>
                No sold items to display
              </Text>
            </Stack>
          </PivotItem>
          
          <PivotItem headerText="Draft" itemIcon="Edit">
            <Stack tokens={{ childrenGap: 16 }} styles={{ root: { paddingTop: '16px' } }}>
              <Text variant="medium" styles={{ root: { color: theme.palette.neutralSecondary } }}>
                No draft listings
              </Text>
            </Stack>
          </PivotItem>
        </Pivot>
      </Card>
    </Stack>
  );

  const renderContent = () => {
    switch (selectedView) {
      case 'marketplace':
        return renderMarketplace();
      case 'crops':
        return renderMyCrops();
      case 'analytics':
        return (
          <Stack tokens={{ childrenGap: 20 }}>
            <Text variant="xxLarge" styles={{ root: { fontWeight: FontWeights.bold } }}>
              Analytics Dashboard
            </Text>
            <Card className={wireframeStyles.dashboardCard}>
              <Text variant="large">Analytics charts and insights will be displayed here</Text>
              <ProgressIndicator label="Loading analytics data..." percentComplete={0.6} />
            </Card>
          </Stack>
        );
      case 'wallet':
        return (
          <Stack tokens={{ childrenGap: 20 }}>
            <Text variant="xxLarge" styles={{ root: { fontWeight: FontWeights.bold } }}>
              Blockchain Wallet
            </Text>
            <Card className={wireframeStyles.dashboardCard}>
              <Text variant="large">Wallet balance and transaction history</Text>
            </Card>
          </Stack>
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <div className={wireframeStyles.container}>
      <Stack horizontal styles={{ root: { height: '100vh' } }}>
        {/* Navigation Sidebar */}
        <Stack.Item styles={{ root: { width: '240px', backgroundColor: theme.palette.white, boxShadow: theme.effects.elevation8 } }}>
          <Stack styles={{ root: { padding: '20px' } }}>
            <Stack horizontal tokens={{ childrenGap: 12 }} verticalAlign="center" styles={{ root: { marginBottom: '32px' } }}>
              <IconButton
                iconProps={{ iconName: 'Plant', style: { fontSize: '24px', color: DefaultPalette.green } }}
                styles={{ root: { width: '40px', height: '40px' } }}
              />
              <Text variant="xLarge" styles={{ root: { fontWeight: FontWeights.bold, color: DefaultPalette.green } }}>
                AgriChain
              </Text>
            </Stack>
            
            <Nav
              groups={[{ links: navItems }]}
              styles={{
                root: { width: '100%' },
                link: { selectors: { ':hover': { backgroundColor: theme.palette.neutralLighter } } },
              }}
            />
          </Stack>
        </Stack.Item>

        {/* Main Content Area */}
        <Stack.Item grow styles={{ root: { overflow: 'auto' } }}>
          <Stack styles={{ root: { padding: '24px', maxWidth: '1200px', margin: '0 auto' } }}>
            {/* Command Bar */}
            <CommandBar
              items={commandBarItems}
              styles={{
                root: {
                  backgroundColor: 'transparent',
                  marginBottom: '24px',
                },
              }}
            />

            {/* Dynamic Content */}
            {renderContent()}
          </Stack>
        </Stack.Item>
      </Stack>

      {/* Detail Panel with Acrylic Effect */}
      <Panel
        isOpen={isPanelOpen}
        onDismiss={() => setIsPanelOpen(false)}
        type={PanelType.medium}
        headerText={selectedCrop ? `${selectedCrop.name} Details` : 'New Crop Listing'}
        className={wireframeStyles.acrylicPanel}
      >
        {selectedCrop ? (
          <Stack tokens={{ childrenGap: 20 }}>
            <img
              src={selectedCrop.image}
              alt={selectedCrop.name}
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }}
            />
            
            <Stack tokens={{ childrenGap: 12 }}>
              <Text variant="xLarge" styles={{ root: { fontWeight: FontWeights.bold } }}>
                {selectedCrop.name}
              </Text>
              <Text variant="large">by {selectedCrop.farmer}</Text>
              <Text variant="medium" styles={{ root: { color: theme.palette.neutralSecondary } }}>
                📍 {selectedCrop.location}
              </Text>
            </Stack>

            <Separator />

            <Stack tokens={{ childrenGap: 16 }}>
              <Stack horizontal horizontalAlign="space-between">
                <Text variant="medium">Quality Score:</Text>
                <Badge styles={{ root: { backgroundColor: getQualityColor(selectedCrop.quality), color: 'white' } }}>
                  {selectedCrop.quality}
                </Badge>
              </Stack>
              
              <Stack horizontal horizontalAlign="space-between">
                <Text variant="medium">Drone Assessment:</Text>
                <Text variant="medium" styles={{ root: { fontWeight: FontWeights.semibold } }}>
                  {selectedCrop.droneScore}/100
                </Text>
              </Stack>
              
              <Stack horizontal horizontalAlign="space-between">
                <Text variant="medium">Estimated Yield:</Text>
                <Text variant="medium" styles={{ root: { fontWeight: FontWeights.semibold } }}>
                  {selectedCrop.yield}
                </Text>
              </Stack>
              
              <Stack horizontal horizontalAlign="space-between">
                <Text variant="medium">Current Bid:</Text>
                <Text variant="large" styles={{ root: { fontWeight: FontWeights.bold, color: DefaultPalette.themePrimary } }}>
                  {selectedCrop.currentBid}
                </Text>
              </Stack>
            </Stack>

            <Separator />

            <Stack tokens={{ childrenGap: 12 }}>
              <Button primary text="Place Bid" styles={{ root: { width: '100%' } }} />
              <Button text="Add to Watchlist" styles={{ root: { width: '100%' } }} />
              <Button text="View Blockchain Record" styles={{ root: { width: '100%' } }} />
            </Stack>
          </Stack>
        ) : (
          <Stack tokens={{ childrenGap: 20 }}>
            <Text variant="large">Create a new crop listing form would be here</Text>
            <ProgressIndicator label="Form components loading..." />
          </Stack>
        )}
      </Panel>
    </div>
  );
};

export default AgriChainWireframe;
