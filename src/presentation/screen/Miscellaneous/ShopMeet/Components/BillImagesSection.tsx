import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  StyleSheet,
} from 'react-native';
import {Colors} from '../../../../theme/theme';
import SectionHeader from './SectionHeader';
import {BillImageItem} from '../../../../../domain/entities/ShopMeet/BillImage.entities';

const {width} = Dimensions.get('window');

interface BillImagesSectionProps {
  billImageList: BillImageItem[];
  isOpen: boolean;
  onToggle: (id: string) => void;
  onImagePress: (src: string) => void;
}

const BillImagesSection: React.FC<BillImagesSectionProps> = ({
  billImageList,
  isOpen,
  onToggle,
  onImagePress,
}) => {
  const chunkArray = (array: any[], size: number) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  };

  const renderImagesGrid = (
    items: any[],
    onPress: (src: string) => void,
    keyName: string,
    captionKey?: string,
  ) => {
    const imageChunks = chunkArray(items, 3);

    return (
      <View style={styles.imagesContainer}>
        {imageChunks.map((chunk: any[], chunkIdx: number) => (
          <View key={chunkIdx} style={styles.imagesRow}>
            {chunk.map((it: any, idx: number) => (
              <TouchableOpacity
                key={idx}
                style={styles.imageCell}
                onPress={() => onPress(it[keyName])}>
                <Image
                  source={{uri: it[keyName]}}
                  style={styles.imageThumb}
                  resizeMode="cover"
                />
                {captionKey ? (
                  <Text style={styles.imageCaption}>{it[captionKey]}</Text>
                ) : null}
              </TouchableOpacity>
            ))}
            {/* Fill empty spaces in the last row if needed */}
            {chunk.length < 3 &&
              Array.from({length: 3 - chunk.length}).map((_, emptyIdx) => (
                <View key={`empty-${emptyIdx}`} style={styles.imageCell} />
              ))}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.cardContainer}>
      <SectionHeader
        title="Bill Update"
        id="4"
        iconName="file-invoice-dollar"
        isOpen={isOpen}
        onPress={onToggle}
      />
      {isOpen && (
        <View style={styles.accordionBody}>
          {billImageList.length === 0 ? (
            <Text style={styles.noDataText}>No records found.</Text>
          ) : (
            renderImagesGrid(
              billImageList,
              onImagePress,
              'MbImageFile',
              'MbRemarks',
            )
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 6,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.13,
    shadowRadius: 12,
    borderWidth: 0,
  },
  accordionBody: {
    backgroundColor: Colors.full_white,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  noDataText: {
    fontSize: 12,
    color: Colors.RedColor,
    textAlign: 'left',
    lineHeight: 18,
  },
  imagesContainer: {
    width: '100%',
  },
  imagesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  imageCell: {
    width: (width - 20 - 32 - 16) / 3, // screen width - scrollContent padding (20) - accordionBody padding (32) - spacing between images (16)
    aspectRatio: 1,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: Colors.color_light_gray,
  },
  imageThumb: {
    width: '100%',
    height: '100%',
  },
  imageCaption: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 4,
    paddingHorizontal: 6,
    backgroundColor: '#00000080',
    color: Colors.full_white,
    fontSize: 10,
  },
});

export default BillImagesSection;
