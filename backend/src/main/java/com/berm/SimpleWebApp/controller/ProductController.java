package com.berm.SimpleWebApp.controller;

import com.berm.SimpleWebApp.model.Product;
import com.berm.SimpleWebApp.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {

    @Autowired
    ProductService service;



    @GetMapping("/products")
    public ResponseEntity<List<Product>> getProduct(){
        return new ResponseEntity<>(service.getProducts(), HttpStatus.OK);

    }

    @GetMapping("/products/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable int id)
    {
        Product prod = service.getProductById(id);

        if (prod != null)

            return new ResponseEntity<>(prod, HttpStatus.OK);
        else
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);

    }


    @PostMapping("/products")
    public ResponseEntity<?> addProduct(@RequestPart Product product,
                            @RequestPart MultipartFile imageFile)
    {
        try {
            Product p1 = service.addProduct(product, imageFile);
            return new ResponseEntity<>(p1, HttpStatus.CREATED);
        }catch (Exception e)
        {
            return new ResponseEntity<>(e.getMessage() ,HttpStatus.INTERNAL_SERVER_ERROR);

        }
    }


    @PutMapping("/products/{id}")

    public ResponseEntity<String> updateProduct(@PathVariable int id, @RequestPart Product product,
                                                @RequestPart MultipartFile imageFile)
    {



        Product prod1 = null;

        try {
            prod1 = service.updateProduct(id, product, imageFile);
        } catch (IOException e)
        {
            return new ResponseEntity<>("Failed to update", HttpStatus.BAD_REQUEST);
        }

        if (prod1 != null) {
            return new ResponseEntity<>("Updated", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Failed to update", HttpStatus.BAD_REQUEST);
        }



    }

    @DeleteMapping("products/{prodId}")
    public ResponseEntity<String> deleteProduct(@PathVariable int prodId)
    {
        Product prod = service.getProductById(prodId);

        if (prod != null) {
            service.deleteProduct(prodId);
            return new ResponseEntity<>("Deleted", HttpStatus.OK);
        }
        else {
            return new ResponseEntity<>("Product not found", HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("products/{prodId}/image")
    public ResponseEntity<byte[]>getImageByProdId(@PathVariable int prodId)
    {
        Product product = service.getProductById(prodId);
        byte[] imageFile = product.getImageData();
        return ResponseEntity.ok().contentType(MediaType.valueOf(product.getImageType())).body(imageFile);
    }

    @GetMapping("/products/search")
    public ResponseEntity<List<Product>> searchProducts(@RequestParam String keyword)
    {
        System.out.println("Searching with "+keyword);
        List<Product> products = service.searchProducts(keyword);
        return new ResponseEntity<>(products, HttpStatus.OK);

    }


}
