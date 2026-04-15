package com.berm.SimpleWebApp.service;

import com.berm.SimpleWebApp.model.Product;
import com.berm.SimpleWebApp.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    ProductRepository repo;

    public List<Product> getProducts() {
        return repo.findAll();
    }

    public Product getProductById(int prodId) {
        return repo.findById(prodId).orElse(null); //returns optional found elem
    }

    public Product addProduct(Product prod, MultipartFile imageFile) throws IOException {
        prod.setImageName(imageFile.getOriginalFilename());
        prod.setImageType(imageFile.getContentType());
        prod.setImageData(imageFile.getBytes());
        return repo.save(prod); //if there, updates, if not, creates
    }

    public Product updateProduct(int id, Product prod, MultipartFile imageFile) throws IOException {

        prod.setImageData(imageFile.getBytes());
        prod.setImageName((imageFile.getOriginalFilename()));
        prod.setImageType(imageFile.getContentType());
        return repo.save(prod);
    }


    public void deleteProduct(int prodId) {
        repo.deleteById(prodId);
    }

    public List<Product> searchProducts(String keyword)
    {
        return repo.searchProducts(keyword);
    }
}