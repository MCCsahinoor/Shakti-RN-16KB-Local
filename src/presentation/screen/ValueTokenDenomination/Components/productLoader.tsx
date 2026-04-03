import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';

const ProductLoader: React.FC<any> = () => {
    return (
        <View style={{ marginHorizontal: 0, marginTop: 10, padding: 10, paddingTop: 0 }}>
            <View style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
                <View style={{ width: '50%', paddingHorizontal: 5 }}><CustomShimmerEffect count={1} height={100} width="100%" borderRadius={10} /></View>
            </View>
        </View>
    )
}

export default ProductLoader;