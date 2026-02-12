import React, { useState, useRef, useCallback } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Alert,
  Dimensions,
  Text,
  LayoutChangeEvent,
} from 'react-native';
import {
  NorthStarHeader,
  RoadmapNode,
  MapConnector,
  DetourBanner,
  RoadmapActionBar,
  ZoomableCanvas,
  AddMilestoneModal,
  NodeActionModal,
} from '../components';
import type { ZoomableCanvasRef } from '../components';
import { colors, Spacing, Typography } from '../theme';

/**
 * Lộ trình (Roadmap) - Vertical Subway Map
 * Critical Path Visualization với nodes (completed/current/locked), connectors, North Star selector.
 */

interface MilestoneNode {
  id: string;
  label: string;
  sublabel?: string;
  state: 'completed' | 'current' | 'locked';
  isSideQuest?: boolean;
  offset?: 'left' | 'right';
}

const MOCK_NORTH_STARS = [
  { id: '1', name: 'Tự do tài chính', eta: 'Tháng 12/2028', delay: 'Trễ 2 tháng' },
  { id: '2', name: 'IPO 2030', eta: 'Tháng 11/2030' },
];

export const RoadmapScreen: React.FC = () => {
  const [activeNorthStarIndex, setActiveNorthStarIndex] = useState(0);
  const [showDetour, setShowDetour] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showNodeActionModal, setShowNodeActionModal] = useState(false);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<MilestoneNode | null>(null);
  const [milestones, setMilestones] = useState<MilestoneNode[]>([]);
  const canvasRef = useRef<ZoomableCanvasRef>(null);
  const justAddedIdRef = useRef<string | null>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  const handleAddMilestone = () => {
    setShowAddModal(true);
  };

  const handleSubmitMilestone = (title: string, timeline: string) => {
    if (editingNodeId) {
      setShowAddModal(false);
      setMilestones((prev) =>
        prev.map((m) =>
          m.id === editingNodeId
            ? { ...m, label: title, sublabel: timeline || undefined }
            : m
        )
      );
      setEditingNodeId(null);
      return;
    } else {
      const newId = Date.now().toString();
      const newMilestone: MilestoneNode = {
        id: newId,
        label: title,
        sublabel: timeline || undefined,
        state: milestones.length === 0 ? 'current' : 'locked',
      };
      justAddedIdRef.current = newId;
      setMilestones((prev) => [...prev, newMilestone]);
      setShowAddModal(false);
    }
  };

  const handleNodeLongPress = (node: MilestoneNode) => {
    if (node.state !== 'current') return;
    setSelectedNode(node);
    setShowNodeActionModal(true);
  };

  const handleAchieved = () => {
    if (!selectedNode) return;
    const idx = milestones.findIndex((m) => m.id === selectedNode.id);
    setMilestones((prev) =>
      prev.map((m, i) => {
        if (m.id === selectedNode.id) return { ...m, state: 'completed' as const };
        if (i === idx + 1) return { ...m, state: 'current' as const };
        return m;
      })
    );
    setSelectedNode(null);
  };

  const handleEdit = () => {
    const node = selectedNode;
    if (!node) return;
    setEditingNodeId(node.id);
    setSelectedNode(null);
    setShowNodeActionModal(false);
    setShowAddModal(true);
  };

  const handleRemove = () => {
    if (!selectedNode) return;
    setMilestones((prev) => prev.filter((m) => m.id !== selectedNode.id));
    setSelectedNode(null);
  };

  const handleLastNodeLayout = useCallback(
    (e: LayoutChangeEvent, nodeId: string) => {
      if (justAddedIdRef.current === nodeId) {
        justAddedIdRef.current = null;
        const { x, y, width, height } = e.nativeEvent.layout;
        const centerX = x + width / 2;
        const centerY = y + height / 2;
        setTimeout(
          () => canvasRef.current?.scrollToCenter(centerX, centerY),
          50
        );
      }
    },
    []
  );

  const handleRerouteOptions = () => {
    Alert.alert('Tùy chọn tái định tuyến', 'Chức năng sắp có');
  };

  const handleReviewDetour = () => {
    Alert.alert('Xem lộ trình rẽ', 'Lộ trình đệm (Tuần đệm)');
  };

  const mainPathNodes = milestones.filter((m) => !m.isSideQuest);
  const sideQuestNodes = milestones.filter((m) => m.isSideQuest);

  return (
    <SafeAreaView style={styles.container}>
      <NorthStarHeader
        items={MOCK_NORTH_STARS}
        activeIndex={activeNorthStarIndex}
        onIndexChange={setActiveNorthStarIndex}
      />

      <View
        style={styles.canvasWrapper}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          setCanvasSize({ width, height });
        }}
      >
        {/* Hình tròn kiểm tra: trung tâm viewport */}
        <View
          style={styles.centerMarker}
          pointerEvents="none"
        />
        <ZoomableCanvas
          ref={canvasRef}
          minScale={0.6}
          maxScale={2.5}
          viewportWidth={canvasSize.width || undefined}
          viewportHeight={canvasSize.height || undefined}
        >
          <View style={[styles.canvas, { minHeight: Dimensions.get('window').height * 1.2 }]}>
            {mainPathNodes.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>Chưa có cột mốc</Text>
                <Text style={styles.emptyHint}>Nhấn "Thêm cột mốc" để bắt đầu</Text>
              </View>
            ) : (
              mainPathNodes.map((node, index) => {
                const isLast = index === mainPathNodes.length - 1;
                return (
                <View
                  key={node.id}
                  onLayout={
                    isLast
                      ? (e) => handleLastNodeLayout(e, node.id)
                      : undefined
                  }
                >
                  <RoadmapNode
                    label={node.label}
                    sublabel={node.sublabel}
                    state={node.state}
                    size={index === 0 ? 'large' : 'medium'}
                    onLongPress={
                      node.state === 'current'
                        ? () => handleNodeLongPress(node)
                        : undefined
                    }
                  />
                  {index === 0 && sideQuestNodes.length > 0 ? (
                    <View style={styles.branchSection}>
                      <View style={styles.connectorWrapper}>
                        <MapConnector height={12} variant="active" />
                      </View>
                      <View style={styles.sideQuestsRow}>
                        {sideQuestNodes.map((sq) => (
                          <RoadmapNode
                            key={sq.id}
                            label={sq.label}
                            state={sq.state}
                            isSideQuest
                            offset={sq.offset}
                          />
                        ))}
                      </View>
                      <View style={styles.connectorWrapper}>
                        <MapConnector height={12} variant="active" />
                      </View>
                    </View>
                  ) : index < mainPathNodes.length - 1 ? (
                    <View style={styles.connectorWrapper}>
                      <MapConnector
                        height={20}
                        variant={
                          node.state === 'completed'
                            ? 'past'
                            : node.state === 'current'
                            ? 'active'
                            : 'future'
                        }
                      />
                    </View>
                  ) : null}
                </View>
              );
              })
            )}

            <DetourBanner
              message="Phát hiện chênh lệch tiến độ. Đã thiết lập lộ trình đệm (Tuần đệm)."
              onReview={handleReviewDetour}
              visible={showDetour}
            />
          </View>
        </ZoomableCanvas>
      </View>

      <RoadmapActionBar
        onAddMilestone={handleAddMilestone}
        onRerouteOptions={handleRerouteOptions}
      />

      <AddMilestoneModal
        visible={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setEditingNodeId(null);
        }}
        onSubmit={handleSubmitMilestone}
        mode={editingNodeId ? 'edit' : 'add'}
        initialTitle={
          editingNodeId
            ? milestones.find((m) => m.id === editingNodeId)?.label ?? ''
            : ''
        }
        initialTimeline={
          editingNodeId
            ? milestones.find((m) => m.id === editingNodeId)?.sublabel ?? ''
            : ''
        }
      />

      <NodeActionModal
        visible={showNodeActionModal}
        onClose={() => {
          setShowNodeActionModal(false);
          setSelectedNode(null);
        }}
        onAchieved={handleAchieved}
        onEdit={handleEdit}
        onRemove={handleRemove}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  canvasWrapper: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  centerMarker: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 24,
    height: 24,
    marginLeft: -12,
    marginTop: -12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  canvas: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.sizes.lg,
    color: colors.textSecondary,
  },
  emptyHint: {
    fontFamily: Typography.fontFamily.body,
    fontSize: Typography.sizes.sm,
    color: colors.inactive,
    marginTop: Spacing.xs,
  },
  connectorWrapper: {
    width: 24,
  },
  branchSection: {
    marginLeft: 0,
  },
  sideQuestsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginLeft: 36,
    paddingVertical: Spacing.sm,
    paddingLeft: Spacing.md,
    gap: Spacing.lg,
    borderLeftWidth: 1,
    borderLeftColor: colors.primary,
  },
});
