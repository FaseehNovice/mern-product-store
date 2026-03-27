import { useProductStore } from '@/store/product'
import { Box, Heading, HStack, IconButton, Image, Text,
    VStack, Button, Input, Dialog, Portal, CloseButton
 } from '@chakra-ui/react'
import { DeleteIcon, EditIcon } from 'lucide-react'
import React, { useState } from 'react'
import { toaster } from "../components/ui/toaster"
import { useColorModeValue } from './ui/color-mode.jsx'

const ProductCard = ({product}) => {

    const [updatedProduct, setUpdatedProduct] = useState({...product});

    const { updateProduct, deleteProduct } = useProductStore();

    const textColor = useColorModeValue("gray.800", 'white')
    const bg = useColorModeValue("white", "gray.800")

    const handleUpdateProduct = async (pid, updatedProduct) => {
        const { success, message } = await updateProduct(pid, updatedProduct);
        if(!success){
            toaster.create({ title:"Error", description:message, type:"error", closable: true })
        } else {
            toaster.create({ title:"Success", description:"Product Updated Successfully", type:"success", closable: true })
        }
    }

    const handleDeleteProduct = async (pid) => {
        const { success, message } = await deleteProduct(pid);
        if(!success){
            toaster.create({ title:"Error", description:message, type:"error", closable: true })
        } else {
            toaster.create({ title:"Success", description:message, type:"success", closable: true })
        }
    }

    return (
        <Box
        shadow={'lg'} rounded={'lg'} overflow={'hidden'}
        transition={'all 0.3s'}
        _hover={{transform: "translateY(-5px)", shadow: "xl"}}
        bg={bg}>

        <Dialog.Root size={{ mdDown: "full", md: "lg" }}>

            <Image src={product.image} alt={product.name} h={48} w='full' objectFit='cover'/>

            <Box p={4}>
                <Heading as='h3' size='md' mb={2}>{product.name}</Heading>
                <Text fontWeight='bold' fontSize='xl' color={textColor} mb={4}>${product.price}</Text>

                <HStack>
                    <Dialog.Trigger asChild>
                        <IconButton colorPalette='blue'><EditIcon/></IconButton>
                    </Dialog.Trigger>
                    <IconButton colorPalette='red' onClick={() => handleDeleteProduct(product._id)}><DeleteIcon/></IconButton>
                </HStack>
            </Box>

                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                    <Dialog.Content>
                        
                        <Dialog.Header>
                        <Dialog.Title>Update Product</Dialog.Title>
                        </Dialog.Header>
                        
                        <Dialog.Body>
                            <VStack gap={4}>
                                    <Input
                                    placeholder='Product Name'
                                    name='name'
                                    value={updatedProduct.name}
                                    onChange={(e) => setUpdatedProduct({...updatedProduct, name: e.target.value})}
                                    />
                                    <Input
                                    placeholder='Price'
                                    name='price'
                                    type='number'
                                    value={updatedProduct.price}
                                    onChange={(e) => setUpdatedProduct({...updatedProduct, price: e.target.value})}
                                    />
                                    <Input
                                    placeholder='Image Url'
                                    name='image'
                                    value={updatedProduct.image}
                                    onChange={(e) => setUpdatedProduct({...updatedProduct, image: e.target.value})}
                                    />
                                </VStack>
                        </Dialog.Body>
                        
                        <Dialog.Footer>

                        <Dialog.ActionTrigger asChild>
                        <Button variant='ghost'>Cancel</Button>
                        </Dialog.ActionTrigger>

                        <Dialog.ActionTrigger asChild>
                        <Button colorPalette='blue' mr={3} onClick={() => handleUpdateProduct(product._id, updatedProduct)}>Update</Button>
                        </Dialog.ActionTrigger>
                
                        </Dialog.Footer>

                        <Dialog.CloseTrigger asChild>
                        <CloseButton size="sm" />
                        </Dialog.CloseTrigger>

                    </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
                </Dialog.Root>

        </Box>
    )
}

export default ProductCard